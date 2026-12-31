import type { WindowMeta } from '../../types'
import { ui } from '../../data/ui'
import { Icon } from '../ui/Icon'

const tileTone = {
  primary: 'bg-surface-container-lowest text-primary',
  ink: 'bg-surface-container-lowest text-ink',
  secondary: 'bg-secondary text-on-secondary',
  terminal: 'bg-terminal-bg text-terminal-success',
}

export function DesktopIcon({
  item,
  active,
  onOpen,
}: {
  item: WindowMeta
  active: boolean
  onOpen: (id: WindowMeta['id']) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(item.id)}
      aria-current={active ? 'page' : undefined}
      aria-label={ui.openWindowAria(item.label)}
      className={`w-28 p-sm rounded-md flex flex-col items-center gap-xs text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
        active
          ? 'border-2 border-ink bg-surface-container-lowest os-shadow-sm'
          : 'border-2 border-transparent hover:border-ink hover:bg-surface-container-lowest'
      }`}
    >
      <span
        className={`w-12 h-12 rounded-md border-2 border-ink flex items-center justify-center ${
          active ? 'bg-primary text-on-primary' : `${tileTone[item.iconTone]} os-shadow-sm`
        }`}
      >
        <Icon name={item.icon} className="text-headline-md" />
      </span>
      <span className="font-label text-label-md text-ink">{item.label}</span>
    </button>
  )
}
