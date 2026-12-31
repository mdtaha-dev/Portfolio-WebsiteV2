import { ui } from '../../data/ui'
import { windowById, type WindowId } from '../../data/windows'
import { useWindowManager } from '../../hooks/useWindowManager'
import { Icon } from '../ui/Icon'
import { AllWindowsLauncher, taskbarWindowLabel } from './AllWindowsLauncher'

export function Taskbar() {
  const { activeWindow, openWindows, openWindow } = useWindowManager()

  return (
    <footer className="sticky bottom-0 z-30 bg-surface-container-lowest border-t-2 border-ink px-lg py-sm">
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between gap-md">
        <nav aria-label={ui.aria.taskbar} className="flex items-center gap-sm flex-wrap">
          <button
            type="button"
            aria-label={ui.home}
            aria-current={activeWindow === 'welcome' ? 'page' : undefined}
            onClick={() => openWindow('welcome')}
            className={`inline-flex items-center gap-xs px-md py-xs border-2 border-ink rounded-md os-shadow-sm font-label text-label-md ${
              activeWindow === 'welcome'
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container-low text-ink hover:bg-surface-container-lowest'
            }`}
          >
            <Icon name="home" className="text-title-md" />
            <span>{ui.home}</span>
          </button>

          <button
            type="button"
            aria-label={ui.terminal}
            aria-current={activeWindow === 'terminal' ? 'page' : undefined}
            onClick={() => openWindow('terminal')}
            className="inline-flex items-center gap-xs px-md py-xs bg-terminal-bg text-terminal-fg border-2 border-ink rounded-md os-shadow-sm font-label text-label-md"
          >
            <Icon name="terminal" className="text-title-md" />
            <span>{ui.terminal}</span>
          </button>

          <span
            className="w-0.5 h-6 bg-outline-variant mx-xs hidden sm:inline-block"
            aria-hidden="true"
          />

          {openWindows
            .filter((id: WindowId) => id !== 'welcome')
            .map((id) => {
              const meta = windowById[id]
              const active = activeWindow === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => openWindow(id)}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex items-center gap-xs px-md py-xs border-2 border-ink rounded-md font-label text-label-md ${
                    active
                      ? 'bg-primary-container text-on-primary-container'
                      : 'bg-surface-container-low text-ink hover:bg-surface-container-lowest'
                  }`}
                >
                  {active ? (
                    <span className="w-2 h-2 rounded-full bg-primary inline-block" aria-hidden="true" />
                  ) : (
                    <Icon name={meta.icon} className="text-body-md text-primary" />
                  )}
                  <span>{taskbarWindowLabel(id)}</span>
                </button>
              )
            })}

          <AllWindowsLauncher activeWindow={activeWindow} onOpen={openWindow} />
        </nav>

        <span className="hidden sm:flex font-label text-label-sm text-on-surface-variant">
          {ui.osVersion}
        </span>
      </div>
    </footer>
  )
}
