/**
 * Tiny Web Audio synthesiser for tahaOS UI sounds.
 * No audio files, no libraries. The AudioContext is created/resumed only on a
 * real pointer or key gesture; sounds requested before that are dropped rather
 * than queued. All envelopes are short, soft and routed through a low-gain bus.
 */
export type Sound =
  | 'open'
  | 'close'
  | 'minimize'
  | 'click'
  | 'hover'
  | 'type'
  | 'error'
  | 'copy'

const MUTE_KEY = 'tahaos.sound.muted.v1'
const MASTER_VOLUME = 0.06
const THROTTLE_MS: Record<Sound, number> = {
  open: 80,
  close: 80,
  minimize: 80,
  click: 70,
  hover: 160,
  type: 65,
  error: 120,
  copy: 120,
}
const SEMANTIC: ReadonlySet<Sound> = new Set(['open', 'close', 'minimize', 'error', 'copy'])

let context: AudioContext | null = null
let master: GainNode | null = null
let unlockAttached = false
let muted = readMuted()
let dragging = false
let gesture = 0
let semanticGesture = -1
const lastPlayed: Partial<Record<Sound, number>> = {}

function readMuted(): boolean {
  try {
    return window.localStorage.getItem(MUTE_KEY) === '1'
  } catch {
    return false
  }
}

export function getAudioContext(): AudioContext | null {
  return context
}

/** Creates/resumes the shared AudioContext inside a user gesture. */
export function unlockAudio(): AudioContext | null {
  const AudioCtx =
    window.AudioContext ??
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioCtx) return null
  if (!context) {
    try {
      context = new AudioCtx()
      master = context.createGain()
      master.gain.value = MASTER_VOLUME
      master.connect(context.destination)
    } catch {
      context = null
      return null
    }
  }
  if (context.state === 'suspended') {
    void context.resume().catch(() => {})
  }
  return context
}

export function isMuted(): boolean {
  return muted
}

export function setMuted(value: boolean): void {
  muted = value
  try {
    window.localStorage.setItem(MUTE_KEY, value ? '1' : '0')
  } catch {
    // Storage can be unavailable; the choice still applies in memory.
  }
}

export function attachSoundUnlock(): void {
  if (unlockAttached || typeof window === 'undefined') return
  unlockAttached = true

  const unlock = () => {
    unlockAudio()
  }

  // Capture phase so the context unlocks before React's click/key handlers run,
  // and each user gesture gets a fresh id for one-sound-per-action deduplication.
  const onGesture = () => {
    gesture += 1
    unlock()
  }
  window.addEventListener('pointerdown', onGesture, true)
  window.addEventListener('keydown', onGesture, true)
  window.addEventListener('click', onGesture, true)

  // Generic button/link click sound, deferred one microtask so a semantic sound
  // from the same action (open/close/minimize/error/copy) wins and avoids a double beep.
  document.addEventListener('click', (event) => {
    if (muted || !context || context.state !== 'running') return
    const target = event.target
    if (!(target instanceof Element)) return
    const control = target.closest('button, a[href]')
    if (!control || control.hasAttribute('disabled') || control.hasAttribute('data-sound')) {
      return
    }
    const currentGesture = gesture
    queueMicrotask(() => {
      if (semanticGesture === currentGesture) return
      playSound('click')
    })
  })
}

export function beginDrag(): void {
  if (dragging) return
  dragging = true
  window.addEventListener('pointerup', endDrag, true)
  window.addEventListener('pointercancel', endDrag, true)
  window.addEventListener('blur', endDrag)
}

export function endDrag(): void {
  if (!dragging) return
  dragging = false
  window.removeEventListener('pointerup', endDrag, true)
  window.removeEventListener('pointercancel', endDrag, true)
  window.removeEventListener('blur', endDrag)
}

function hasFinePointer(): boolean {
  return typeof window.matchMedia === 'function'
    ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
    : false
}

export function playHover(pointerType: string): void {
  if (pointerType !== 'mouse' || !hasFinePointer()) return
  playSound('hover')
}

function tone(
  start: number,
  end: number,
  duration: number,
  peak: number,
  type: OscillatorType = 'sine',
  delay = 0,
): void {
  if (!context || !master) return
  const t0 = context.currentTime + delay
  const osc = context.createOscillator()
  const gain = context.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(start, t0)
  if (end !== start) {
    osc.frequency.exponentialRampToValueAtTime(end, t0 + duration)
  }
  gain.gain.setValueAtTime(0.0001, t0)
  gain.gain.linearRampToValueAtTime(peak, t0 + Math.min(0.012, duration / 3))
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration)
  osc.connect(gain)
  gain.connect(master)
  osc.start(t0)
  osc.stop(t0 + duration + 0.01)
}

export function playSound(sound: Sound): void {
  if (muted || !context || !master || context.state !== 'running') return
  if (sound === 'hover' && (dragging || !hasFinePointer())) return
  const now = performance.now()
  if (now - (lastPlayed[sound] ?? -Infinity) < THROTTLE_MS[sound]) return
  lastPlayed[sound] = now
  if (SEMANTIC.has(sound)) semanticGesture = gesture

  switch (sound) {
    case 'open':
      tone(420, 660, 0.11, 0.7)
      tone(660, 880, 0.07, 0.35, 'sine', 0.05)
      break
    case 'close':
      tone(560, 280, 0.12, 0.65)
      break
    case 'minimize':
      tone(440, 260, 0.09, 0.55)
      break
    case 'click':
      tone(640, 560, 0.045, 0.5, 'triangle')
      break
    case 'hover':
      tone(880, 920, 0.035, 0.28)
      break
    case 'type':
      tone(1100, 1000, 0.02, 0.32)
      break
    case 'error':
      tone(240, 190, 0.15, 0.65, 'triangle')
      tone(220, 170, 0.15, 0.4, 'sine', 0.03)
      break
    case 'copy':
      tone(660, 660, 0.05, 0.5)
      tone(990, 990, 0.07, 0.45, 'sine', 0.06)
      break
  }
}
