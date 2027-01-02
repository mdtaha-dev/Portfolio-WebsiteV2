import { useState, useSyncExternalStore } from 'react'
import { profile } from '../../data/profile'
import { ui } from '../../data/ui'
import { useISTClock } from '../../hooks/useISTClock'
import { isMusicPlaying, setMusicEnabled, subscribeMusic } from '../../lib/music'
import { isMuted, playSound, setMuted } from '../../lib/sound'
import { Icon } from '../ui/Icon'

export function TopBar({ compact = false }: { compact?: boolean }) {
  const clock = useISTClock(!compact)
  const [muted, setMutedState] = useState(isMuted)
  const musicOn = useSyncExternalStore(subscribeMusic, isMusicPlaying, () => false)

  const toggleMute = () => {
    const next = !muted
    setMutedState(next)
    setMuted(next)
    if (!next) playSound('click')
  }

  const toggleMusic = () => {
    // Reflect real playback: if music is enabled but hasn't started yet, this
    // click starts it instead of switching it off.
    setMusicEnabled(!musicOn)
  }

  return (
    <header className="sticky top-0 z-30 shrink-0 bg-surface-container-lowest border-b-2 border-ink px-lg py-sm flex items-center justify-between gap-md">
      <div className="flex items-center gap-sm">
        <span className="w-6 h-6 rounded-sm bg-primary text-on-primary border-2 border-ink flex items-center justify-center">
          <Icon name="terminal" className="text-body-sm" />
        </span>
        <span className="font-label text-label-lg text-ink">{ui.brand}</span>
      </div>

      {!compact && profile.availability && (
        <span
          role="status"
          className="inline-flex items-center gap-sm px-md py-xs rounded-full border-2 border-ink bg-primary-container text-on-primary-container font-label text-label-md"
        >
          <span className="w-2 h-2 rounded-full bg-primary inline-block" aria-hidden="true" />
          <span>{profile.availability}</span>
        </span>
      )}

      <div className="flex items-center gap-md">
        <button
          type="button"
          onClick={toggleMute}
          aria-pressed={muted}
          aria-label={muted ? ui.controls.unmuteSounds : ui.controls.muteSounds}
          title={muted ? ui.controls.unmuteSounds : ui.controls.muteSounds}
          className="min-h-11 md:min-h-0 inline-flex items-center gap-xs px-md py-xs rounded-md border-2 border-ink bg-surface-container-low text-ink font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
        >
          <Icon name={muted ? 'volume_off' : 'volume_up'} className="text-title-md" />
          <span className="hidden md:inline">
            {muted ? ui.controls.soundMuted : ui.controls.soundOn}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleMusic}
          aria-pressed={musicOn}
          aria-label={musicOn ? ui.controls.disableMusic : ui.controls.enableMusic}
          title={musicOn ? ui.controls.disableMusic : ui.controls.enableMusic}
          className="min-h-11 md:min-h-0 inline-flex items-center gap-xs px-md py-xs rounded-md border-2 border-ink bg-surface-container-low text-ink font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
        >
          <Icon name={musicOn ? 'music_note' : 'music_off'} className="text-title-md" />
          <span className="hidden md:inline">{ui.controls.music}</span>
        </button>

        <span className="font-label text-label-md text-on-surface-variant tabular-nums">
          {clock}
        </span>
      </div>
    </header>
  )
}
