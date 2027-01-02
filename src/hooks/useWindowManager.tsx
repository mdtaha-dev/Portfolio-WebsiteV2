import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { ui } from '../data/ui'
import { windowById, type WindowId } from '../data/windows'
import { playSound } from '../lib/sound'
import { DESKTOP_QUERY } from './useMediaQuery'

export type FocusTarget =
  | { kind: 'window'; id: WindowId; token: number }
  | { kind: 'home'; token: number }

interface WindowManagerState {
  order: WindowId[]
  minimized: WindowId[]
  active: WindowId | null
  focusTarget: FocusTarget | null
  announcement: string
  // On mobile, closing a window opened from a list returns to that list.
  returnTo: Partial<Record<WindowId, WindowId>>
}

interface OpenOptions {
  focusElement?: boolean
  returnTo?: WindowId
}

interface WindowManager {
  activeWindow: WindowId | null
  openWindows: WindowId[]
  minimizedWindows: WindowId[]
  focusTarget: FocusTarget | null
  announcement: string
  openWindow: (id: WindowId, options?: OpenOptions) => void
  focusWindow: (id: WindowId, options?: OpenOptions) => void
  minimizeWindow: (id: WindowId) => void
  closeWindow: (id: WindowId) => void
  toggleWindow: (id: WindowId) => void
  announce: (message: string) => void
}

const WindowManagerContext = createContext<WindowManager | null>(null)
let focusToken = 0

function windowFromHash(): WindowId | null {
  const id = window.location.hash.replace(/^#/, '') as WindowId
  return id in windowById ? id : null
}

function topVisible(order: WindowId[], minimized: WindowId[]): WindowId | null {
  for (let i = order.length - 1; i >= 0; i--) {
    if (!minimized.includes(order[i])) return order[i]
  }
  return null
}

function nextFocusTarget(
  id: WindowId | null,
): FocusTarget {
  return id
    ? { kind: 'window', id, token: ++focusToken }
    : { kind: 'home', token: ++focusToken }
}

function initialState(): WindowManagerState {
  const id = windowFromHash()
  return {
    order: id ? [id] : ['welcome'],
    minimized: [],
    active: id ?? 'welcome',
    focusTarget: null,
    announcement: '',
    returnTo: {},
  }
}

export function windowUrl(id: WindowId) {
  return `${window.location.origin}${window.location.pathname}#${id}`
}

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WindowManagerState>(initialState)
  const stateRef = useRef(state)
  stateRef.current = state

  // Every focused window has its own hash URL. `pushState` (rather than setting
  // location.hash) keeps the address bar synced without polluting history with
  // duplicate entries; Back/Forward restores the previously focused window.
  useEffect(() => {
    const desired = state.active ? `#${state.active}` : ''
    if (window.location.hash !== desired) {
      const url = desired
        ? `${window.location.pathname}${window.location.search}${desired}`
        : `${window.location.pathname}${window.location.search}`
      window.history.pushState({ windowId: state.active }, '', url)
    }
  }, [state.active])

  useEffect(() => {
    const onPopState = () => {
      const id = windowFromHash()
      setState((prev) => {
        const target = id ?? 'welcome'
        const order = prev.order.includes(target)
          ? prev.order
          : [...prev.order, target]
        return {
          ...prev,
          order,
          minimized: prev.minimized.filter((item) => item !== target),
          active: target,
          announcement: ui.announcements.focused(windowById[target].title),
        }
      })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const openWindow = useCallback((id: WindowId, options?: OpenOptions) => {
    const prevState = stateRef.current
    if (!prevState.order.includes(id) || prevState.minimized.includes(id)) {
      playSound('open')
    }
    setState((prev) => {
      const wasOpen = prev.order.includes(id)
      const returnTo = { ...prev.returnTo }
      if (options?.returnTo) returnTo[id] = options.returnTo
      else delete returnTo[id]
      return {
        order: wasOpen
          ? [...prev.order.filter((item) => item !== id), id]
          : [...prev.order, id],
        minimized: prev.minimized.filter((item) => item !== id),
        active: id,
        focusTarget:
          options?.focusElement === false
            ? prev.focusTarget
            : { kind: 'window', id, token: ++focusToken },
        announcement: wasOpen
          ? ui.announcements.focused(windowById[id].title)
          : ui.announcements.opened(windowById[id].title),
        returnTo,
      }
    })
  }, [])

  const focusWindow = useCallback((id: WindowId, options?: OpenOptions) => {
    setState((prev) => {
      const wasOpen = prev.order.includes(id)
      return {
        order: wasOpen
          ? [...prev.order.filter((item) => item !== id), id]
          : [...prev.order, id],
        minimized: prev.minimized.filter((item) => item !== id),
        active: id,
        focusTarget:
          options?.focusElement === false
            ? prev.focusTarget
            : { kind: 'window', id, token: ++focusToken },
        announcement: ui.announcements.focused(windowById[id].title),
        returnTo: prev.returnTo,
      }
    })
  }, [])

  const minimizeWindow = useCallback((id: WindowId) => {
    if (
      stateRef.current.order.includes(id) &&
      !stateRef.current.minimized.includes(id)
    ) {
      playSound('minimize')
    }
    setState((prev) => {
      if (!prev.order.includes(id)) return prev
      const minimized = prev.minimized.includes(id)
        ? prev.minimized
        : [...prev.minimized, id]
      const nextActive = topVisible(prev.order, minimized)
      return {
        ...prev,
        minimized,
        active: nextActive,
        focusTarget: nextActive
          ? { kind: 'window', id: nextActive, token: ++focusToken }
          : prev.focusTarget,
        announcement: ui.announcements.minimized(windowById[id].title),
      }
    })
  }, [])

  const closeWindow = useCallback((id: WindowId) => {
    if (stateRef.current.order.includes(id)) playSound('close')
    setState((prev) => {
      if (!prev.order.includes(id)) return prev
      const order = prev.order.filter((item) => item !== id)
      const minimized = prev.minimized.filter((item) => item !== id)
      const returnTo = { ...prev.returnTo }
      const parent =
        typeof window !== 'undefined' &&
        !window.matchMedia(DESKTOP_QUERY).matches
          ? returnTo[id]
          : undefined
      delete returnTo[id]

      if (parent && parent !== id) {
        const nextOrder = order.includes(parent) ? order : [...order, parent]
        return {
          ...prev,
          order: nextOrder,
          minimized: prev.minimized.filter((item) => item !== parent),
          active: parent,
          focusTarget: { kind: 'window', id: parent, token: ++focusToken },
          announcement: ui.announcements.closed(windowById[id].title),
          returnTo,
        }
      }

      const nextActive = topVisible(order, minimized)
      return {
        ...prev,
        order,
        minimized,
        active: nextActive,
        focusTarget: nextFocusTarget(nextActive),
        announcement: ui.announcements.closed(windowById[id].title),
        returnTo,
      }
    })
  }, [])

  const toggleWindow = useCallback((id: WindowId) => {
    const current = stateRef.current
    if (current.active === id && !current.minimized.includes(id)) {
      minimizeWindow(id)
    } else {
      openWindow(id)
    }
  }, [minimizeWindow, openWindow])

  const announce = useCallback((message: string) => {
    setState((prev) => ({ ...prev, announcement: message }))
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        !event.shiftKey &&
        !event.altKey &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault()
        openWindow('terminal')
        return
      }
      if (event.key !== 'Escape') return
      const active = stateRef.current.active
      if (!active) return
      // The All Windows launcher handles Escape in the capture phase and stops
      // propagation, so it closes before the focused window does.
      event.preventDefault()
      closeWindow(active)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [closeWindow, openWindow])

  const value = useMemo<WindowManager>(
    () => ({
      activeWindow: state.active,
      openWindows: state.order,
      minimizedWindows: state.minimized,
      focusTarget: state.focusTarget,
      announcement: state.announcement,
      openWindow,
      focusWindow,
      minimizeWindow,
      closeWindow,
      toggleWindow,
      announce,
    }),
    [
      state.active,
      state.order,
      state.minimized,
      state.focusTarget,
      state.announcement,
      openWindow,
      focusWindow,
      minimizeWindow,
      closeWindow,
      toggleWindow,
      announce,
    ],
  )

  return (
    <WindowManagerContext.Provider value={value}>
      {children}
    </WindowManagerContext.Provider>
  )
}

export function useWindowManager() {
  const ctx = useContext(WindowManagerContext)
  if (!ctx) throw new Error('useWindowManager must be used inside WindowManagerProvider')
  return ctx
}
