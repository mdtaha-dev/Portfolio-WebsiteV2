import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { windowById, type WindowId } from '../data/windows'

interface WindowManager {
  activeWindow: WindowId
  openWindows: WindowId[]
  openWindow: (id: WindowId) => void
  closeWindow: () => void
  goHome: () => void
}

const WindowManagerContext = createContext<WindowManager | null>(null)

function windowFromHash(): WindowId {
  const id = window.location.hash.replace(/^#/, '') as WindowId
  return id in windowById ? id : 'welcome'
}

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [activeWindow, setActiveWindow] = useState<WindowId>(windowFromHash)
  const [openWindows, setOpenWindows] = useState<WindowId[]>(() => {
    const initial = windowFromHash()
    return initial === 'welcome' ? ['welcome', 'makermemo', 'vibekit'] : ['welcome', initial]
  })

  useEffect(() => {
    const onHashChange = () => setActiveWindow(windowFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const openWindow = useCallback((id: WindowId) => {
    setActiveWindow(id)
    setOpenWindows((current) => (current.includes(id) ? current : [...current, id]))
    const nextHash = id === 'welcome' ? '' : `#${id}`
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash
    }
  }, [])

  const closeWindow = useCallback(() => openWindow('welcome'), [openWindow])
  const goHome = useCallback(() => openWindow('welcome'), [openWindow])

  const value = useMemo(
    () => ({ activeWindow, openWindows, openWindow, closeWindow, goHome }),
    [activeWindow, openWindows, openWindow, closeWindow, goHome],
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
