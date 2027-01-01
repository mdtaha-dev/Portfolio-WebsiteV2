import type { Point, WindowMeta, WindowId } from '../../types'
import { DesktopIcon } from './DesktopIcon'

interface IconRailProps {
  label: string
  items: WindowMeta[]
  activeWindow: WindowId | null
  positions: Partial<Record<WindowId, Point>>
  onOpen: (id: WindowId) => void
  onBeginDrag?: (id: WindowId, rect: DOMRect) => Point
  onDrag?: (id: WindowId, point: Point) => void
  onNudge?: (id: WindowId, dx: number, dy: number) => void
}

export function IconRail({
  label,
  items,
  activeWindow,
  positions,
  onOpen,
  onBeginDrag,
  onDrag,
  onNudge,
}: IconRailProps) {
  return (
    <nav aria-label={label} className="grid grid-cols-1 gap-md justify-items-center">
      {items.map((item) => (
        <DesktopIcon
          key={item.id}
          item={item}
          active={activeWindow === item.id}
          draggable={Boolean(onBeginDrag)}
          position={positions[item.id]}
          onOpen={onOpen}
          onBeginDrag={onBeginDrag}
          onDrag={onDrag}
          onNudge={onNudge}
        />
      ))}
    </nav>
  )
}
