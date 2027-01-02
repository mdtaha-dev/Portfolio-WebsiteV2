import { profile } from '../../data/profile'
import { ui } from '../../data/ui'
import { useWindowManager } from '../../hooks/useWindowManager'
import { ActiveWindow } from '../windows/ActiveWindow'
import { MobileHome } from './MobileHome'
import { TopBar } from './TopBar'

export function MobileShell() {
  const { activeWindow, announcement } = useWindowManager()
  const isHome = activeWindow === null || activeWindow === 'welcome'

  return (
    <div
      className={`${isHome ? 'min-h-screen' : 'h-dvh'} flex flex-col bg-surface-container-lowest`}
    >
      <TopBar compact />

      {isHome ? (
        <>
          <MobileHome />
          <footer className="bg-surface-container-lowest border-t-2 border-ink px-lg py-sm flex items-center justify-between">
            <span className="font-label text-label-sm text-on-surface-variant">
              {ui.osVersion}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant">
              {profile.shortLocation}
            </span>
          </footer>
        </>
      ) : (
        <div className="flex-1 min-h-0 flex flex-col">
          <ActiveWindow key={activeWindow} id={activeWindow} mode="mobile" />
        </div>
      )}

      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>
    </div>
  )
}
