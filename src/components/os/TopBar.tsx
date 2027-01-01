import { profile } from '../../data/profile'
import { ui } from '../../data/ui'
import { useISTClock } from '../../hooks/useISTClock'
import { Icon } from '../ui/Icon'

export function TopBar({ compact = false }: { compact?: boolean }) {
  const clock = useISTClock(!compact)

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

      <span className="font-label text-label-md text-on-surface-variant tabular-nums">
        {clock}
      </span>
    </header>
  )
}
