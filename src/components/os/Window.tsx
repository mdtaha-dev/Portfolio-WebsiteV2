import { useEffect, useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ui } from '../../data/ui'
import type { Point, WindowId, WindowMode } from '../../types'
import { useWindowManager, windowUrl } from '../../hooks/useWindowManager'
import { Icon } from '../ui/Icon'
import { EASE_OUT } from '../../lib/motion'
import { beginDrag, endDrag, playSound } from '../../lib/sound'

interface WindowProps {
  id: WindowId
  title: string
  path?: string
  category?: string
  mode: WindowMode
  subHeader?: ReactNode
  position?: Point
  width?: number
  maxHeight?: number
  zIndex?: number
  origin?: Point
  exitTarget?: Point
  onMove?: (id: WindowId, point: Point) => void
  onNudge?: (id: WindowId, dx: number, dy: number) => void
  showClose?: boolean
  children: ReactNode
}

/**
 * The single OS window frame used by every window on both layouts.
 * Desktop: absolutely positioned, draggable via pointer or arrow keys, with
 * focus/minimize/close/share controls and hard ink-offset shadow.
 * Mobile: full-screen sheet with 44px controls and no dragging.
 */
export function Window({
  id,
  title,
  path,
  category,
  mode,
  subHeader,
  position,
  width,
  maxHeight,
  zIndex,
  origin,
  exitTarget,
  onMove,
  onNudge,
  showClose = true,
  children,
}: WindowProps) {
  const {
    activeWindow,
    focusWindow,
    minimizeWindow,
    closeWindow,
    focusTarget,
    announce,
  } = useWindowManager()
  const reduce = useReducedMotion()
  const focused = activeWindow === id
  const titleRef = useRef<HTMLHeadingElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const dragRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    origin: Point
  } | null>(null)

  useEffect(() => {
    if (focusTarget?.kind === 'window' && focusTarget.id === id) {
      // On mobile, leave the input alone until the visitor taps the terminal
      // body so the soft keyboard does not open on its own.
      const input =
        id === 'terminal' && mode === 'desktop'
          ? sectionRef.current?.querySelector<HTMLInputElement>('#terminal-input')
          : null
      ;(input ?? titleRef.current)?.focus({ preventScroll: true })
    }
  }, [focusTarget, id, mode])

  const handleCopyLink = async () => {
    const url = windowUrl(id)
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable')
      }
      await navigator.clipboard.writeText(url)
      announce(ui.controls.linkCopied)
      playSound('copy')
    } catch {
      announce(ui.controls.linkCopyFailed)
      playSound('error')
    }
  }

  const onHeaderPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (mode !== 'desktop' || !position || event.button !== 0) return
    if ((event.target as HTMLElement).closest('button')) return
    beginDrag()
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      origin: position,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    focusWindow(id, { focusElement: false })
  }

  const onHeaderPointerMove = (event: PointerEvent<HTMLElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId || !onMove) return
    onMove(id, {
      x: drag.origin.x + event.clientX - drag.startX,
      y: drag.origin.y + event.clientY - drag.startY,
    })
  }

  const onHeaderPointerUp = (event: PointerEvent<HTMLElement>) => {
    endDrag()
    if (dragRef.current?.pointerId !== event.pointerId) return
    dragRef.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const onMoveKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (mode !== 'desktop' || !onNudge) return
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
    onNudge(id, nudge.x, nudge.y)
  }

  // Scale about the icon's center so the window appears to grow out of its
  // desktop icon, and scale back toward its taskbar pill on minimize.
  const openOrigin = origin && position
    ? { x: origin.x - position.x, y: origin.y - position.y }
    : { x: 0, y: 0 }
  const closeOrigin = exitTarget && position
    ? { x: exitTarget.x - position.x, y: exitTarget.y - position.y }
    : { x: 0, y: 40 }

  const desktopStyle =
    mode === 'desktop'
      ? {
          left: position?.x ?? 0,
          top: position?.y ?? 0,
          width,
          ...(maxHeight ? { maxHeight } : {}),
          zIndex,
          ...(reduce ? {} : { transformOrigin: `${openOrigin.x}px ${openOrigin.y}px` }),
        }
      : undefined

  const controlClass =
    mode === 'mobile'
      ? 'w-11 h-11 rounded-md border-2 border-ink bg-surface-container-lowest text-ink os-shadow-sm flex items-center justify-center'
      : 'w-7 h-7 rounded-sm border-2 border-ink bg-surface-container-lowest text-ink flex items-center justify-center'

  const motionProps =
    mode === 'desktop' && !reduce
      ? {
          initial: { opacity: 0, scale: 0.12 },
          animate: { opacity: 1, scale: 1 },
          exit: {
            opacity: 0,
            scale: 0.12,
            transformOrigin: `${closeOrigin.x}px ${closeOrigin.y}px`,
          },
          transition: { duration: 0.26, ease: EASE_OUT },
        }
      : mode === 'mobile' && !reduce
        ? {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: 16 },
            transition: { duration: 0.24, ease: EASE_OUT },
          }
        : {}

  return (
    <motion.section
      ref={sectionRef}
      aria-labelledby={`window-title-${id}`}
      onPointerDownCapture={() => {
        if (mode === 'desktop' && !focused) {
          focusWindow(id, { focusElement: false })
        }
      }}
      onFocusCapture={() => {
        if (mode === 'desktop' && !focused) {
          focusWindow(id, { focusElement: false })
        }
      }}
      style={desktopStyle}
      className={
        mode === 'desktop'
          ? `absolute flex flex-col bg-surface-container-lowest border-2 border-ink rounded-md ${
              focused ? 'os-window-shadow' : 'os-shadow-sm'
            } overflow-hidden`
          : 'flex-1 flex flex-col border-0 rounded-none bg-surface-container-lowest overflow-hidden'
      }
      {...motionProps}
    >
      <header
        onPointerDown={onHeaderPointerDown}
        onPointerMove={onHeaderPointerMove}
        onPointerUp={onHeaderPointerUp}
        onPointerCancel={onHeaderPointerUp}
        className={`sticky top-0 z-30 shrink-0 bg-surface-container border-b-2 border-ink px-lg py-sm flex items-center justify-between gap-md ${
          mode === 'desktop'
            ? 'touch-none select-none cursor-grab active:cursor-grabbing'
            : ''
        }`}
      >
        <div className="flex items-center gap-sm min-w-0">
          {mode === 'desktop' && (
            <>
              <div className="flex items-center gap-sm" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-secondary border-2 border-ink inline-block" />
                <span className="w-3 h-3 rounded-full bg-primary border-2 border-ink inline-block" />
                <span className="w-3 h-3 rounded-full bg-surface-container-lowest border-2 border-ink inline-block" />
              </div>
              <button
                type="button"
                onKeyDown={onMoveKeyDown}
                aria-label={`${ui.controls.moveWindow}: ${title}. ${ui.controls.windowMoveHint}`}
                title={ui.controls.windowMoveHint}
                className="w-7 h-7 rounded-sm border-2 border-ink bg-surface-container-lowest text-ink flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <Icon name="open_with" className="text-body-md" />
              </button>
            </>
          )}

          {mode === 'mobile' && category && (
            <span className="px-sm py-xs rounded-sm border-2 border-ink bg-secondary text-on-secondary font-label text-label-sm shrink-0">
              {category}
            </span>
          )}

          <h2
            ref={titleRef}
            id={`window-title-${id}`}
            tabIndex={-1}
            className="font-label text-label-lg md:text-label-md text-ink truncate focus:outline-none"
          >
            {title}
          </h2>
        </div>

        {mode === 'desktop' && path && (
          <span className="font-label text-label-sm text-on-surface-variant shrink-0">
            {path}
          </span>
        )}

        <div
          role="group"
          aria-label={ui.aria.windowControls(title)}
          className="flex items-center gap-xs shrink-0"
        >
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              void handleCopyLink()
            }}
            data-sound="copy"
            aria-label={`${ui.controls.copyLink}: ${title}`}
            title={ui.controls.copyLink}
            className={`${controlClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink`}
          >
            <Icon name="link" className="text-body-md" />
          </button>

          {mode === 'desktop' && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                minimizeWindow(id)
              }}
              aria-label={`${ui.controls.minimize}: ${title}`}
              title={ui.controls.minimize}
              className={`${controlClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink`}
            >
              <Icon name="remove" className="text-body-md" />
            </button>
          )}

          {showClose && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                closeWindow(id)
              }}
              aria-label={`${ui.controls.close}: ${title}`}
              title={ui.controls.close}
              className={`${controlClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink`}
            >
              <Icon name="close" className="text-body-md md:text-title-md" />
            </button>
          )}
        </div>
      </header>

      {subHeader && (
        <div
          className={`shrink-0 bg-surface-container-low border-b-2 border-ink px-lg py-sm md:px-xl md:py-md`}
        >
          {subHeader}
        </div>
      )}

      <div
        className={
          mode === 'desktop'
            ? 'flex-1 min-h-0 overflow-y-auto'
            : 'flex-1 overflow-y-auto'
        }
      >
        {children}
      </div>
    </motion.section>
  )
}
