import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { BootScreen } from './components/os/BootScreen'
import { DesktopShell } from './components/os/DesktopShell'
import { MobileShell } from './components/os/MobileShell'
import { WindowManagerProvider } from './hooks/useWindowManager'
import { DESKTOP_QUERY, useMediaQuery } from './hooks/useMediaQuery'
import { attachMusic, isMusicEnabled, startMusic } from './lib/music'
import { attachSoundUnlock, isMuted, unlockAudio } from './lib/sound'

const BOOT_KEY = 'tahaos.booted.v1'

function shouldShowEntry(): boolean {
  if (typeof window === 'undefined') return false
  try {
    if (window.localStorage.getItem(BOOT_KEY) === '1') return false
  } catch {
    // ignore storage errors
  }
  // Skip the entry screen when both music and sound are turned off.
  return !(isMuted() && !isMusicEnabled())
}

export default function App() {
  const isDesktop = useMediaQuery(DESKTOP_QUERY)
  const [showEntry, setShowEntry] = useState(shouldShowEntry)

  const enterDesktop = useCallback(() => {
    try {
      window.localStorage.setItem(BOOT_KEY, '1')
    } catch {
      // ignore
    }
    unlockAudio()
    startMusic()
    setShowEntry(false)
  }, [])

  useEffect(() => {
    attachSoundUnlock()
    attachMusic()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <WindowManagerProvider>
        {isDesktop ? <DesktopShell /> : <MobileShell />}
        {showEntry && <BootScreen onEnter={enterDesktop} />}
      </WindowManagerProvider>
    </MotionConfig>
  )
}
