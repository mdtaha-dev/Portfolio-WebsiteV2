import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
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
const ICON_HEIGHT = 104
const STAGE_PADDING_Y = 24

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
  const [windowMaxHeight, setWindowMaxHeight] = useState(600)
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
      // Window height is content-driven up to windowMaxHeight, so clamp against
      // that ceiling to guarantee even the tallest window stays inside the stage.
      const itemH =
        kind === 'window'
          ? Math.min(windowMaxHeight, Math.max(0, maxH - STAGE_PADDING_Y * 2))
          : ICON_HEIGHT
      return {
        x: Math.round(Math.max(0, Math.min(point.x, Math.max(0, maxW - itemW)))),
        y: Math.round(Math.max(0, Math.min(point.y, Math.max(0, maxH - itemH)))),
      }
    },
    [windowWidth, windowMaxHeight],
  )

  const defaultPosition = useCallback(
    (index: number): Point => {
      const rect = stageRef.current?.getBoundingClientRect()
      const maxW = rect?.width ?? 1024
      const left = Math.max(96, Math.round((maxW - windowWidth) / 2)) + (index % 5) * 24
      const top = STAGE_PADDING_Y + (index % 5) * 24
      return clamp({ x: left, y: top }, 'window')
    },
    [clamp, windowWidth],
  )

  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const syncStage = () => {
      const rect = stage.getBoundingClientRect()
      setWindowWidth(Math.max(340, Math.min(920, rect.width - 288)))
      setWindowMaxHeight(Math.max(120, rect.height - STAGE_PADDING_Y * 2))
      setWindowPositions((prev) => {
        let changed = false
        const next: Partial<Record<WindowId, Point>> = {}
        for (const [key, value] of Object.entries(prev)) {
          const clamped = clamp(value, 'window')
          if (clamped.x !== value.x || clamped.y !== value.y) changed = true
          next[key as WindowId] = clamped
        }
        return changed ? next : prev
      })
      setIconPositions((prev) => {
        let changed = false
        const next: Partial<Record<WindowId, Point>> = {}
        for (const [key, value] of Object.entries(prev)) {
          const clamped = clamp(value, 'icon')
          if (clamped.x !== value.x || clamped.y !== value.y) changed = true
          next[key as WindowId] = clamped
        }
        if (changed) saveIconPositions(next)
        return changed ? next : prev
      })
    }
    syncStage()
    const observer = new ResizeObserver(syncStage)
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

  const getOrigin = useCallback((id: WindowId): Point | undefined => {
    const icon = stageRef.current?.querySelector<HTMLElement>(`[data-icon-id="${id}"]`)
    if (!icon) return undefined
    const rect = icon.getBoundingClientRect()
    return rectToStage({ ...rect, left: rect.left + rect.width / 2, top: rect.top + rect.height / 2 } as DOMRect)
  }, [rectToStage])

  const getExitTarget = useCallback((id: WindowId): Point => {
    const task = document.querySelector<HTMLElement>(`[data-taskbar-id="${id}"]`)
    if (task) {
      const rect = task.getBoundingClientRect()
      return rectToStage({ ...rect, left: rect.left + rect.width / 2, top: rect.top + rect.height / 2 } as DOMRect)
    }
    return { x: window.innerWidth / 2, y: window.innerHeight - 40 }
  }, [rectToStage])

  // Icons stay mounted inside their rail even when dragged out of flow (absolute
  // positioning relative to the stage), so pointer capture is never lost.
  return (
    <div className="h-dvh overflow-hidden flex flex-col">
      <TopBar />

      <main
        ref={stageRef}
        aria-label={ui.aria.desktopStage}
        className="relative flex-1 min-h-0 max-w-screen-2xl w-full mx-auto px-lg py-xl overflow-hidden"
      >
        <p className="sr-only">
          {ui.controls.windowMoveHint}. {ui.controls.iconMoveHint}
        </p>

        <div className="h-full grid grid-cols-1 md:grid-cols-[96px_1fr_96px] lg:grid-cols-[120px_1fr_120px] gap-xl items-start">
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
            staggerStart={leftRailWindows.length}
            activeWindow={activeWindow}
            onOpen={focusWindow}
            {...iconProps}
          />
        </div>

        <AnimatePresence>
          {openWindows
            .map((id, index) => ({ id, index }))
            .filter(({ id }) => !minimizedWindows.includes(id))
            .map(({ id, index }) => {
              const position = windowPositions[id] ?? defaultPosition(index)
              return (
                <ActiveWindow
                  key={id}
                  id={id}
                  mode="desktop"
                  position={position}
                  width={windowWidth}
                  maxHeight={windowMaxHeight}
                  zIndex={10 + index}
                  origin={getOrigin(id)}
                  exitTarget={getExitTarget(id)}
                  onMove={moveWindow}
                  onNudge={nudgeWindow}
                />
              )
            })}
        </AnimatePresence>
      </main>

      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>

      <Taskbar onResetIcons={resetIcons} />
    </div>
  )
}
