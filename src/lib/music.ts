/**
 * Original background music generated with the Web Audio API.
 * A quiet-evening ambient piece: soft, mellow piano-like notes with a slow
 * decay over a very quiet warm pad, gentle low-pass filtering, long reverb and
 * generous silence between short phrases. 64 BPM, low-middle register, original
 * chords and phrase contours whose order and spacing vary continuously.
 * No samples, no libraries, no imitation of existing songs.
 *
 * Starts only after a user gesture, fades in over 4s and fades out when hidden.
 * Shares the sound module's unlocked AudioContext but uses its own very quiet
 * gain bus so UI clicks stay clear.
 */
import { getAudioContext, unlockAudio } from './sound'

const MUSIC_KEY = 'tahaos.music.enabled.v1'
const BPM = 64
const BEAT = 60 / BPM
const MUSIC_LEVEL = 0.1
const FADE_IN_SECONDS = 0.2
const FADE_OUT_SECONDS = 0.8

interface Chord {
  bass: number // MIDI note for the low warm pad
  tones: number[] // low-middle register notes (D3–A4) for the phrases
}

// Original F-major / D-minor chord palette: gently nostalgic, warm and hopeful.
const CHORDS: Chord[] = [
  { bass: 41, tones: [53, 57, 60, 64, 67] }, // Fmaj9
  { bass: 38, tones: [50, 53, 57, 60, 64] }, // Dm9
  { bass: 46, tones: [53, 58, 62, 65, 69] }, // Bbmaj7/9
  { bass: 43, tones: [50, 55, 58, 62, 65] }, // Gm9
  { bass: 45, tones: [52, 55, 60, 64, 67] }, // Am7
  { bass: 48, tones: [55, 60, 62, 64, 67] }, // Cadd9
  { bass: 38, tones: [50, 57, 60, 64, 69] }, // Dm11 colour
  { bass: 41, tones: [53, 57, 62, 64, 69] }, // F6/9
]

// Each phrase is [tone index in the current chord, beats until the next note].
// Short, unhurried contours separated by long rests.
const PHRASES: Array<Array<[number, number]>> = [
  [[0, 2.5], [2, 0]],
  [[2, 2], [1, 0]],
  [[1, 1.8], [3, 2.2], [2, 0]],
  [[3, 2], [2, 2.4], [1, 0]],
  [[4, 2.5], [2, 0]],
  [[0, 2], [1, 2.2], [2, 0]],
  [[2, 3], [4, 0]],
  [[1, 2.2], [0, 0]],
]

let enabled = readEnabled()
let attached = false
let started = false
let hasStartedOnce = false
let fadeGain: GainNode | null = null
let dryGain: GainNode | null = null
let reverb: ConvolverNode | null = null
let timer: number | null = null
let chordOrder: number[] = []
let chordPos = 0
let chordUntil = 0
let phraseOrder: number[] = []
let phrasePos = 0
let nextPhraseAt = 0
let seed = (Date.now() ^ 0x9e3779b9) >>> 0
const listeners = new Set<() => void>()

function notify(): void {
  listeners.forEach((listener) => listener())
}

function readEnabled(): boolean {
  try {
    const raw = window.localStorage.getItem(MUSIC_KEY)
    if (raw === '1') return true
    if (raw === '0') return false
  } catch {
    // Fall back to the device default.
  }
  // Off by default on touch/mobile devices; on by default on desktop.
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

export function isMusicEnabled(): boolean {
  return enabled
}

/** True only when the music engine is actually playing (not merely enabled). */
export function isMusicPlaying(): boolean {
  return started
}

export function subscribeMusic(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** Starts playback from a user gesture; no-op if audio is blocked or hidden. */
export function startMusic(): void {
  if (!enabled || document.hidden) return
  const ctx = unlockAudio()
  if (!ctx) return
  if (ctx.state === 'running') {
    start(ctx)
  } else {
    void ctx.resume().then(() => {
      if (enabled && !document.hidden && !started && ctx.state === 'running') start(ctx)
    }).catch(() => {})
  }
}

export function setMusicEnabled(value: boolean): void {
  enabled = value
  try {
    window.localStorage.setItem(MUSIC_KEY, value ? '1' : '0')
  } catch {
    // Storage can be unavailable; the choice still applies in memory.
  }
  if (!value) {
    stop(0.5)
  } else {
    startMusic()
  }
}

function rand(): number {
  seed = (seed + 0x6d2b79f5) >>> 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

function shuffled(length: number, avoidFirst?: number): number[] {
  const result = Array.from({ length }, (_, i) => i)
  for (let i = length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  if (avoidFirst !== undefined && result[0] === avoidFirst && length > 1) {
    ;[result[0], result[1]] = [result[1], result[0]]
  }
  return result
}

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12)
}

function makeImpulse(ctx: AudioContext): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * 3.8)
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate)
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel)
    let low = 0
    for (let i = 0; i < length; i++) {
      const decay = Math.pow(1 - i / length, 2.4)
      low = low * 0.78 + (rand() * 2 - 1) * decay * 0.22
      data[i] = low * 0.55
    }
  }
  return buffer
}

function connectVoice(node: AudioNode): void {
  if (dryGain) node.connect(dryGain)
  if (reverb) node.connect(reverb)
}

function ensureGraph(ctx: AudioContext): void {
  if (fadeGain) return
  fadeGain = ctx.createGain()
  fadeGain.gain.value = 0.0001
  fadeGain.connect(ctx.destination)

  dryGain = ctx.createGain()
  dryGain.gain.value = 0.62
  dryGain.connect(fadeGain)

  reverb = ctx.createConvolver()
  reverb.buffer = makeImpulse(ctx)
  const wetGain = ctx.createGain()
  wetGain.gain.value = 0.46
  reverb.connect(wetGain)
  wetGain.connect(fadeGain)
}

function playPad(ctx: AudioContext, bass: number, at: number, duration: number): void {
  // Lift the pad an octave so its lowest note sits around D3–C4 rather than
  // sub-bass that laptop speakers cannot reproduce.
  const padRoot = bass + 12
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 320
  const env = ctx.createGain()
  env.gain.setValueAtTime(0.0001, at)
  env.gain.linearRampToValueAtTime(0.095, at + 3)
  env.gain.setValueAtTime(0.095, at + Math.max(3.1, duration - 2.5))
  env.gain.linearRampToValueAtTime(0.0001, at + duration + 1.5)
  filter.connect(env)
  connectVoice(env)

  const voices: Array<[number, number]> = [
    [0, 1],
    [7, 0.45],
    [12, 0.22],
  ]
  for (const [offset, level] of voices) {
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = midiToFreq(padRoot + offset)
    osc.detune.value = (rand() - 0.5) * 4
    const gain = ctx.createGain()
    gain.gain.value = level
    osc.connect(gain)
    gain.connect(filter)
    osc.start(at)
    osc.stop(at + duration + 1.7)
  }
}

function playPianoNote(ctx: AudioContext, midi: number, at: number): void {
  const freq = midiToFreq(midi)
  const duration = 3.4 + rand() * 1.6
  const velocity = 0.14 + rand() * 0.08
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(1050, at)
  filter.frequency.exponentialRampToValueAtTime(380, at + duration)
  const env = ctx.createGain()
  env.gain.setValueAtTime(0.0001, at)
  env.gain.linearRampToValueAtTime(velocity, at + 0.025)
  env.gain.exponentialRampToValueAtTime(0.0001, at + duration)
  filter.connect(env)
  connectVoice(env)

  const partials: Array<[OscillatorType, number, number]> = [
    ['sine', 1, 1],
    ['triangle', 2, 0.08],
    ['sine', 3, 0.015],
  ]
  for (const [type, ratio, level] of partials) {
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.value = freq * ratio
    osc.detune.value = (rand() - 0.5) * 2.5
    const gain = ctx.createGain()
    gain.gain.value = level
    osc.connect(gain)
    gain.connect(filter)
    osc.start(at)
    osc.stop(at + duration + 0.05)
  }
}

function schedule(ctx: AudioContext): void {
  if (!enabled || !started || document.hidden) return
  const now = ctx.currentTime
  if (now >= chordUntil) {
    const slot = chordOrder[chordPos % chordOrder.length]
    const beats = 6 + Math.floor(rand() * 4)
    playPad(ctx, CHORDS[slot].bass, now + 0.05, beats * BEAT)
    chordUntil = now + beats * BEAT + 0.05
    chordPos += 1
    if (chordPos % chordOrder.length === 0) {
      chordOrder = shuffled(CHORDS.length, chordOrder[chordOrder.length - 1])
    }
  }
  if (now >= nextPhraseAt) {
    const chord = CHORDS[chordOrder[(chordPos - 1 + CHORDS.length) % CHORDS.length]]
    const phrase = PHRASES[phraseOrder[phrasePos % phraseOrder.length]]
    let cursor = now + 0.03
    for (const [toneIndex, spacing] of phrase) {
      playPianoNote(ctx, chord.tones[toneIndex], cursor)
      cursor += spacing * BEAT + (rand() - 0.5) * 0.12
    }
    phrasePos += 1
    if (phrasePos % phraseOrder.length === 0) {
      phraseOrder = shuffled(PHRASES.length, phraseOrder[phraseOrder.length - 1])
    }
    // Generous silence after each phrase, with occasional longer breaths.
    const restBeats = 3 + rand() * 2.5 + (rand() < 0.2 ? 2.5 : 0)
    nextPhraseAt = cursor + restBeats * BEAT
  }
  timer = window.setTimeout(() => schedule(ctx), 350)
}

function rampFade(target: number, seconds: number): void {
  const ctx = getAudioContext()
  if (!ctx || !fadeGain) return
  const param = fadeGain.gain
  const now = ctx.currentTime
  const withHold = param as AudioParam & { cancelAndHoldAtTime?: (t: number) => void }
  if (typeof withHold.cancelAndHoldAtTime === 'function') {
    withHold.cancelAndHoldAtTime(now)
  } else {
    param.cancelScheduledValues(now)
    param.setValueAtTime(param.value, now)
  }
  param.linearRampToValueAtTime(target, now + seconds)
}

function start(ctx: AudioContext): void {
  if (!enabled || started || document.hidden) return
  ensureGraph(ctx)
  started = true
  hasStartedOnce = true
  if (chordOrder.length === 0) chordOrder = shuffled(CHORDS.length)
  if (phraseOrder.length === 0) phraseOrder = shuffled(PHRASES.length)
  chordUntil = ctx.currentTime
  nextPhraseAt = ctx.currentTime + BEAT * 2
  rampFade(MUSIC_LEVEL, FADE_IN_SECONDS)
  schedule(ctx)
  notify()
}

function stop(seconds: number): void {
  const wasPlaying = started
  started = false
  if (timer !== null) {
    window.clearTimeout(timer)
    timer = null
  }
  rampFade(0.0001, seconds)
  if (wasPlaying) notify()
}

export function attachMusic(): void {
  if (attached || typeof window === 'undefined') return
  attached = true

  // Playback starts only from explicit user actions (Enter desktop / Music
  // button); the browser's autoplay policy is respected by unlockAudio().
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stop(FADE_OUT_SECONDS)
    } else if (enabled && hasStartedOnce) {
      startMusic()
    }
  })
}
