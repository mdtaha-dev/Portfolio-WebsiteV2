import { useEffect } from 'react'
import { ui } from '../../data/ui'
import { allWindows, windowById } from '../../data/windows'
import { useWindowManager } from '../../hooks/useWindowManager'
import { Icon } from '../ui/Icon'
import { AllWindowsLauncher } from './AllWindowsLauncher'

const isMac =
  typeof navigator !== 'undefined' &&
  /Mac|iPod|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

export function Taskbar({ onResetIcons }: { onResetIcons?: () => void }) {
  const shortcut = isMac ? ui.controls.terminalShortcutMac : ui.controls.terminalShortcut
  const {
    activeWindow,
    openWindows,
    minimizedWindows,
    openWindow,
    closeWindow,
    toggleWindow,
    focusTarget,
  } = useWindowManager()

  useEffect(() => {
    if (focusTarget?.kind === 'home') {
      document.getElementById('taskbar-home')?.focus({ preventScroll: true })
    }
  }, [focusTarget])

  const openPills = allWindows
    .filter((meta) => meta.id !== 'welcome' && openWindows.includes(meta.id))
    .map((meta) => meta.id)

  return (
    <footer className="shrink-0 z-30 bg-surface-container-lowest border-t-2 border-ink px-lg py-sm">
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between gap-md">
        <nav aria-label={ui.aria.taskbar} className="flex items-center gap-sm flex-wrap">
          <button
            id="taskbar-home"
            type="button"
            aria-label={ui.taskbarAria.home}
            aria-current={activeWindow === 'welcome' ? 'page' : undefined}
            onClick={() => openWindow('welcome')}
            className={`inline-flex items-center gap-xs px-md py-xs border-2 border-ink rounded-md os-shadow-sm font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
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
            aria-label={`${ui.openWindowAria(ui.terminal)} (${shortcut})`}
            title={`${ui.openWindowAria(ui.terminal)} (${shortcut})`}
            aria-current={activeWindow === 'terminal' ? 'page' : undefined}
            onClick={() => openWindow('terminal')}
            className="inline-flex items-center gap-xs px-md py-xs bg-terminal-bg text-terminal-fg border-2 border-ink rounded-md os-shadow-sm font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <Icon name="terminal" className="text-title-md" />
            <span>{ui.terminal}</span>
            <kbd className="hidden md:inline-block px-xs rounded-sm border border-terminal-fg bg-terminal-bg font-label text-label-sm text-terminal-success">
              {shortcut}
            </kbd>
          </button>

          <span
            className="w-0.5 h-6 bg-outline-variant mx-xs hidden sm:inline-block"
            aria-hidden="true"
          />

          {openPills.map((id) => {
            const meta = windowById[id]
            const active = activeWindow === id
            const minimized = minimizedWindows.includes(id)
            return (
              <div
                key={id}
                className={`inline-flex items-center border-2 border-ink rounded-md font-label text-label-md ${
                  active
                    ? 'bg-primary-container text-on-primary-container'
                    : minimized
                      ? 'border-dashed bg-surface-container text-on-surface-variant'
                      : 'bg-surface-container-low text-ink'
                }`}
              >
                <button
                  type="button"
                  data-taskbar-id={id}
                  onClick={() => toggleWindow(id)}
                  aria-label={`${active ? ui.taskbarAria.minimizeWindow(meta.label) : ui.taskbarAria.focusWindow(meta.label)}${
                    minimized ? ` (${ui.controls.minimized})` : ''
                  }`}
                  aria-pressed={active && !minimized}
                  className="inline-flex items-center gap-xs px-md py-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
                >
                  {active && !minimized ? (
                    <span
                      className="w-2 h-2 rounded-full bg-primary inline-block"
                      aria-hidden="true"
                    />
                  ) : (
                    <Icon name={meta.icon} className="text-body-md text-primary" />
                  )}
                  <span>{meta.label}</span>
                </button>
                <button
                  type="button"
                  onClick={() => closeWindow(id)}
                  aria-label={ui.taskbarAria.closeWindow(meta.label)}
                  title={ui.controls.close}
                  className="w-6 h-6 flex items-center justify-center border-l-2 border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
                >
                  <Icon name="close" className="text-body-sm" />
                </button>
              </div>
            )
          })}

          <AllWindowsLauncher
            activeWindow={activeWindow}
            onOpen={openWindow}
            onResetIcons={onResetIcons}
          />
        </nav>

        <span className="hidden sm:flex font-label text-label-sm text-on-surface-variant">
          {ui.osVersion}
        </span>
      </div>
    </footer>
  )
}
