import { useCallback, useEffect, useRef, useState } from 'react'
import { ui } from '../../data/ui'
import { leftRailWindows, rightRailWindows, windowById } from '../../data/windows'
import { useWindowManager } from '../../hooks/useWindowManager'
import type { Point, WindowId } from '../../types'
import { ActiveWindow } from '../windows/ActiveWindow'
import { IconRail } from './IconRail'
import { Taskbar } from './Taskbar'
import { TopBar } from './TopBar'

const ICON_STORAGE_KEY = 'tahaos.iconPositions.v1'
const ICON_WIDTH = 112
const ICON_HEIGHT = 88

function loadIconPositions(): Partial<Record<WindowId, Point>> {
  try {
    const raw = window.localStorage.getItem(ICON_STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as Record<string, Point>
    const valid: Partial<Record<WindowId, Point>> = {}
    for (const [key, value] of Object.entries(parsed)) {
      if (
        key in windowById &&
        value &&
        Number.isFinite(value.x) &&
        Number.isFinite(value.y)
      ) {
        valid[key as WindowId] = { x: value.x, y: value.y }
      }
    }
    return valid
  } catch {
    return {}
  }
}

function saveIconPositions(positions: Partial<Record<WindowId, Point>>) {
  try {
    window.localStorage.setItem(ICON_STORAGE_KEY, JSON.stringify(positions))
  } catch {
    // Storage can be unavailable (private mode); positions still work in memory.
  }
}

export function DesktopShell() {
  const {
    activeWindow,
    openWindows,
    minimizedWindows,
    focusWindow,
    announcement,
    announce,
  } = useWindowManager()
  const stageRef = useRef<HTMLElement>(null)
  const [windowWidth, setWindowWidth] = useState(880)
  const [windowPositions, setWindowPositions] = useState<
    Partial<Record<WindowId, Point>>
  >({})
  const [iconPositions, setIconPositions] = useState<
    Partial<Record<WindowId, Point>>
  >(loadIconPositions)
  const windowPositionsRef = useRef(windowPositions)
  windowPositionsRef.current = windowPositions
  const iconPositionsRef = useRef(iconPositions)
  iconPositionsRef.current = iconPositions

  const clamp = useCallback(
    (point: Point, kind: 'window' | 'icon'): Point => {
      const rect = stageRef.current?.getBoundingClientRect()
      const maxW = rect?.width ?? window.innerWidth
      const maxH = rect?.height ?? window.innerHeight
      const itemW = kind === 'window' ? Math.min(windowWidth, maxW) : ICON_WIDTH
      const itemH = kind === 'window' ? 44 : ICON_HEIGHT
      return {
        x: Math.round(Math.max(0, Math.min(point.x, Math.max(0, maxW - itemW)))),
        y: Math.round(Math.max(0, Math.min(point.y, Math.max(0, maxH - itemH)))),
      }
    },
    [windowWidth],
  )

  const defaultPosition = useCallback(
    (index: number): Point => {
      const rect = stageRef.current?.getBoundingClientRect()
      const maxW = rect?.width ?? 1024
      const left = Math.max(96, Math.round((maxW - windowWidth) / 2)) + (index % 5) * 24
      const top = 24 + (index % 5) * 28
      return clamp({ x: left, y: top }, 'window')
    },
    [clamp, windowWidth],
  )

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const updateSize = () => {
      const width = stage.getBoundingClientRect().width
      setWindowWidth(Math.max(340, Math.min(920, width - 288)))
    }
    updateSize()
    const observer = new ResizeObserver(() => {
      updateSize()
      setWindowPositions((prev) => {
        const next: Partial<Record<WindowId, Point>> = {}
        for (const [key, value] of Object.entries(prev)) {
          next[key as WindowId] = clamp(value, 'window')
        }
        return next
      })
      setIconPositions((prev) => {
        const next: Partial<Record<WindowId, Point>> = {}
        for (const [key, value] of Object.entries(prev)) {
          next[key as WindowId] = clamp(value, 'icon')
        }
        saveIconPositions(next)
        return next
      })
    })
    observer.observe(stage)
    return () => observer.disconnect()
  }, [clamp])

  useEffect(() => {
    setWindowPositions((prev) => {
      let changed = false
      const next = { ...prev }
      openWindows.forEach((id, index) => {
        if (!next[id]) {
          next[id] = defaultPosition(index)
          changed = true
        }
      })
      return changed ? next : prev
    })
  }, [openWindows, defaultPosition])

  const moveWindow = useCallback(
    (id: WindowId, point: Point) => {
      setWindowPositions((prev) => ({ ...prev, [id]: clamp(point, 'window') }))
    },
    [clamp],
  )

  const nudgeWindow = useCallback(
    (id: WindowId, dx: number, dy: number) => {
      const current = windowPositionsRef.current[id] ?? defaultPosition(0)
      const next = clamp({ x: current.x + dx, y: current.y + dy }, 'window')
      setWindowPositions((prev) => ({ ...prev, [id]: next }))
      announce(ui.announcements.windowMoved(windowById[id].title, next.x, next.y))
    },
    [announce, clamp, defaultPosition],
  )

  const rectToStage = useCallback((rect: DOMRect): Point => {
    const stageRect = stageRef.current?.getBoundingClientRect()
    return {
      x: Math.round(rect.left - (stageRect?.left ?? 0)),
      y: Math.round(rect.top - (stageRect?.top ?? 0)),
    }
  }, [])

  const beginIconDrag = useCallback(
    (id: WindowId, rect: DOMRect): Point => {
      const origin = clamp(rectToStage(rect), 'icon')
      const next = { ...iconPositionsRef.current, [id]: origin }
      iconPositionsRef.current = next
      setIconPositions(next)
      saveIconPositions(next)
      return origin
    },
    [clamp, rectToStage],
  )

  const moveIcon = useCallback(
    (id: WindowId, point: Point) => {
      const next = {
        ...iconPositionsRef.current,
        [id]: clamp(point, 'icon'),
      }
      iconPositionsRef.current = next
      setIconPositions(next)
      saveIconPositions(next)
    },
    [clamp],
  )

  const nudgeIcon = useCallback(
    (id: WindowId, dx: number, dy: number) => {
      const element = stageRef.current?.querySelector<HTMLElement>(
        `[data-icon-id="${id}"]`,
      )
      const current =
        iconPositionsRef.current[id] ??
        (element ? clamp(rectToStage(element.getBoundingClientRect()), 'icon') : { x: 0, y: 0 })
      const next = clamp({ x: current.x + dx, y: current.y + dy }, 'icon')
      const positions = { ...iconPositionsRef.current, [id]: next }
      iconPositionsRef.current = positions
      setIconPositions(positions)
      saveIconPositions(positions)
      announce(ui.announcements.iconMoved(windowById[id].label, next.x, next.y))
    },
    [announce, clamp, rectToStage],
  )

  const resetIcons = useCallback(() => {
    iconPositionsRef.current = {}
    setIconPositions({})
    try {
      window.localStorage.removeItem(ICON_STORAGE_KEY)
    } catch {
      // Ignore storage failures.
    }
    announce(ui.announcements.iconsReset)
  }, [announce])

  const iconProps = {
    positions: iconPositions,
    onBeginDrag: beginIconDrag,
    onDrag: moveIcon,
    onNudge: nudgeIcon,
  }

  // Icons stay mounted inside their rail even when dragged out of flow (absolute
  // positioning relative to the stage), so pointer capture is never lost.
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <TopBar />

      <main
        ref={stageRef}
        aria-label={ui.aria.desktopStage}
        className="relative flex-1 min-h-[620px] max-w-screen-2xl w-full mx-auto px-lg py-xl"
      >
        <p className="sr-only">
          {ui.controls.windowMoveHint}. {ui.controls.iconMoveHint}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-[96px_1fr_96px] lg:grid-cols-[120px_1fr_120px] gap-xl items-start">
          <IconRail
            label={ui.aria.projectsRail}
            items={leftRailWindows}
            activeWindow={activeWindow}
            onOpen={focusWindow}
            {...iconProps}
          />
          <div aria-hidden="true" />
          <IconRail
            label={ui.aria.profileRail}
            items={rightRailWindows}
            activeWindow={activeWindow}
            onOpen={focusWindow}
            {...iconProps}
          />
        </div>

        {openWindows
          .map((id, index) => ({ id, index }))
          .filter(({ id }) => !minimizedWindows.includes(id))
          .map(({ id, index }) => (
            <ActiveWindow
              key={id}
              id={id}
              mode="desktop"
              position={windowPositions[id] ?? defaultPosition(index)}
              width={windowWidth}
              zIndex={10 + index}
              onMove={moveWindow}
              onNudge={nudgeWindow}
            />
          ))}
      </main>

      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>

      <Taskbar onResetIcons={resetIcons} />
    </div>
  )
}
