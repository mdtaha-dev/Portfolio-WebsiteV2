import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { BootScreen } from './components/os/BootScreen'
import { DesktopShell } from './components/os/DesktopShell'
import { MobileShell } from './components/os/MobileShell'
import { WindowManagerProvider } from './hooks/useWindowManager'
import { useMediaQuery } from './hooks/useMediaQuery'
import { attachMusic } from './lib/music'
import { attachSoundUnlock } from './lib/sound'

const BOOT_KEY = 'tahaos.booted.v1'

export default function App() {
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const [booting, setBooting] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem(BOOT_KEY) !== '1'
  })

  const finishBoot = useCallback(() => {
    try {
      window.localStorage.setItem(BOOT_KEY, '1')
    } catch {
      // ignore
    }
    setBooting(false)
  }, [])

  useEffect(() => {
    attachSoundUnlock()
    attachMusic()
  }, [])

  useEffect(() => {
    if (!booting) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        e.stopPropagation()
        finishBoot()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [booting, finishBoot])

  return (
    <MotionConfig reducedMotion="user">
      <WindowManagerProvider>
        {isDesktop ? <DesktopShell /> : <MobileShell />}
        <AnimatePresence>{booting && <BootScreen onDone={finishBoot} />}</AnimatePresence>
      </WindowManagerProvider>
    </MotionConfig>
  )
}
