import { ui } from '../../data/ui'
import { leftRailWindows, rightRailWindows } from '../../data/windows'
import { useWindowManager } from '../../hooks/useWindowManager'
import { ActiveWindow } from '../windows/ActiveWindow'
import { IconRail } from './IconRail'
import { Taskbar } from './Taskbar'
import { TopBar } from './TopBar'

export function DesktopShell() {
  const { activeWindow, openWindow } = useWindowManager()

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <TopBar />

      <main className="flex-1 grid grid-cols-1 md:grid-cols-[96px_1fr_96px] lg:grid-cols-[120px_1fr_120px] gap-xl px-lg py-xl items-start max-w-screen-2xl w-full mx-auto">
        <IconRail
          label={ui.aria.projectsRail}
          items={leftRailWindows}
          activeWindow={activeWindow}
          onOpen={openWindow}
        />

        <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto">
          <ActiveWindow id={activeWindow} />
        </div>

        <IconRail
          label={ui.aria.profileRail}
          items={rightRailWindows}
          activeWindow={activeWindow}
          onOpen={openWindow}
        />
      </main>

      <Taskbar />
    </div>
  )
}
