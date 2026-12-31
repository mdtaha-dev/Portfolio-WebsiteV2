import type { WindowMeta } from '../../types'
import { DesktopIcon } from './DesktopIcon'

export function IconRail({
  label,
  items,
  activeWindow,
  onOpen,
}: {
  label: string
  items: WindowMeta[]
  activeWindow: WindowMeta['id']
  onOpen: (id: WindowMeta['id']) => void
}) {
  return (
    <nav
      aria-label={label}
      className="grid grid-cols-1 gap-md justify-items-center"
    >
      {items.map((item) => (
        <DesktopIcon
          key={item.id}
          item={item}
          active={activeWindow === item.id}
          onOpen={onOpen}
        />
      ))}
    </nav>
  )
}
