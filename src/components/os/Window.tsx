import { useEffect, useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { ui } from '../../data/ui'
import type { Point, WindowId, WindowMode } from '../../types'
import { useWindowManager, windowUrl } from '../../hooks/useWindowManager'
import { Icon } from '../ui/Icon'

interface WindowProps {
  id: WindowId
  title: string
  path?: string
  category?: string
  mode: WindowMode
  subHeader?: ReactNode
  position?: Point
  width?: number
  zIndex?: number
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
  zIndex,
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
  const focused = activeWindow === id
  const titleRef = useRef<HTMLHeadingElement>(null)
  const dragRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    origin: Point
  } | null>(null)

  useEffect(() => {
    if (focusTarget?.kind === 'window' && focusTarget.id === id) {
      titleRef.current?.focus({ preventScroll: true })
    }
  }, [focusTarget, id])

  const handleCopyLink = async () => {
    const url = windowUrl(id)
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable')
      }
      await navigator.clipboard.writeText(url)
      announce(ui.controls.linkCopied)
    } catch {
      // Clipboard API can be blocked outside secure contexts; the address bar
      // already holds the shareable URL for this window.
      announce(ui.controls.linkCopyFailed)
    }
  }

  const onHeaderPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (mode !== 'desktop' || !position || event.button !== 0) return
    if ((event.target as HTMLElement).closest('button')) return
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

  const desktopStyle =
    mode === 'desktop'
      ? { left: position?.x ?? 0, top: position?.y ?? 0, width, zIndex }
      : undefined

  const controlClass =
    mode === 'mobile'
      ? 'w-11 h-11 rounded-md border-2 border-ink bg-surface-container-lowest text-ink os-shadow-sm flex items-center justify-center'
      : 'w-7 h-7 rounded-sm border-2 border-ink bg-surface-container-lowest text-ink flex items-center justify-center'

  return (
    <section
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
          ? `absolute bg-surface-container-lowest border-2 border-ink rounded-md ${
              focused ? 'os-window-shadow' : 'os-shadow-sm'
            } overflow-hidden`
          : 'flex-1 flex flex-col border-0 rounded-none bg-surface-container-lowest overflow-hidden'
      }
    >
      <header
        onPointerDown={onHeaderPointerDown}
        onPointerMove={onHeaderPointerMove}
        onPointerUp={onHeaderPointerUp}
        onPointerCancel={onHeaderPointerUp}
        className={`sticky top-0 z-30 bg-surface-container border-b-2 border-ink px-lg py-sm flex items-center justify-between gap-md ${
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
          className={`bg-surface-container-low border-b-2 border-ink px-lg py-sm md:px-xl md:py-md`}
        >
          {subHeader}
        </div>
      )}

      <div className={mode === 'mobile' ? 'flex-1 overflow-y-auto' : ''}>
        {children}
      </div>
    </section>
  )
}
