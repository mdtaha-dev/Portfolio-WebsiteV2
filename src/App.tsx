import { MotionConfig } from 'motion/react'
import { DesktopShell } from './components/os/DesktopShell'
import { MobileShell } from './components/os/MobileShell'
import { WindowManagerProvider } from './hooks/useWindowManager'
import { useMediaQuery } from './hooks/useMediaQuery'

export default function App() {
  const isDesktop = useMediaQuery('(min-width: 768px)')

  return (
    <MotionConfig reducedMotion="user">
      <WindowManagerProvider>
        {isDesktop ? <DesktopShell /> : <MobileShell />}
      </WindowManagerProvider>
    </MotionConfig>
  )
}
