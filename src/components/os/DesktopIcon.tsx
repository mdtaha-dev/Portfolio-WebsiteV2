import { useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { EASE_OUT } from '../../lib/motion'
import { beginDrag, endDrag, playHover } from '../../lib/sound'
import { ui } from '../../data/ui'
import type { Point, WindowId } from '../../types'
import { Icon } from '../ui/Icon'

const tileTone = {
  primary: 'bg-surface-container-lowest text-primary',
  ink: 'bg-surface-container-lowest text-ink',
  secondary: 'bg-secondary text-on-secondary',
  terminal: 'bg-terminal-bg text-terminal-success',
}

interface DesktopIconProps {
  item: {
    id: WindowId
    label: string
    icon: string
    iconTone: 'primary' | 'ink' | 'secondary' | 'terminal'
  }
  index?: number
  active: boolean
  draggable?: boolean
  position?: Point
  onOpen: (id: WindowId) => void
  onBeginDrag?: (id: WindowId, rect: DOMRect) => Point
  onDrag?: (id: WindowId, point: Point) => void
  onNudge?: (id: WindowId, dx: number, dy: number) => void
}

export function DesktopIcon({
  item,
  index = 0,
  active,
  draggable = false,
  position,
  onOpen,
  onBeginDrag,
  onDrag,
  onNudge,
}: DesktopIconProps) {
  const dragRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    origin: Point
    moved: boolean
  } | null>(null)
  const suppressClickRef = useRef(false)
  const reduce = useReducedMotion()

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (!draggable || !onBeginDrag || event.button !== 0) return
    beginDrag()
    const origin = onBeginDrag(item.id, event.currentTarget.getBoundingClientRect())
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      origin,
      moved: false,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId || !onDrag) return
    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) drag.moved = true
    if (drag.moved) {
      onDrag(item.id, { x: drag.origin.x + dx, y: drag.origin.y + dy })
    }
  }

  const onPointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    endDrag()
    if (dragRef.current?.pointerId !== event.pointerId) return
    suppressClickRef.current = dragRef.current.moved
    dragRef.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const onClick = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      return
    }
    onOpen(item.id)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!draggable || !onNudge) return
    const step = event.shiftKey ? 48 : 16
    const delta: Record<string, Point> = {
      ArrowLeft: { x: -step, y: 0 },
      ArrowRight: { x: step, y: 0 },
      ArrowUp: { x: 0, y: -step },
      ArrowDown: { x: 0, y: step },
    }
    const nudge = delta[event.key]
    if (!nudge) return
    event.preventDefault()
    onNudge(item.id, nudge.x, nudge.y)
  }

  return (
    <>
      {position && <div className="w-28 h-[104px]" aria-hidden="true" />}
      <motion.button
        initial={reduce ? false : { opacity: 0, scale: 0.85, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: EASE_OUT, delay: reduce ? 0 : Math.min(index * 0.05, 0.35) }}
        type="button"
        data-icon-id={item.id}
        onClick={onClick}
        onPointerEnter={(event) => playHover(event.pointerType)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        aria-current={active ? 'page' : undefined}
        aria-label={ui.openWindowAria(item.label)}
        title={draggable ? ui.controls.iconMoveHint : undefined}
        style={position ? { left: position.x, top: position.y } : undefined}
        className={`w-28 p-sm rounded-md flex flex-col items-center gap-xs text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
          position ? 'absolute z-20 touch-none select-none' : ''
        } ${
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
      </motion.button>
    </>
  )
}
