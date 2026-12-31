import { useEffect, useRef, useState } from 'react'
import { appWindows, windowById, type WindowId } from '../../data/windows'
import { ui } from '../../data/ui'
import { Icon } from '../ui/Icon'

export function AllWindowsLauncher({
  activeWindow,
  onOpen,
}: {
  activeWindow: WindowId
  onOpen: (id: WindowId) => void
}) {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onPointerDown = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [open])

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center gap-xs px-md py-xs bg-primary-container text-on-primary-container border-2 border-ink rounded-md font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
      >
        <Icon name="apps" className="text-body-md" />
        <span>
          {ui.allWindows} ({appWindows.length})
        </span>
      </button>

      {open && (
        <div className="absolute bottom-full right-0 mb-sm w-64 bg-surface-container-lowest border-2 border-ink rounded-md os-window-shadow p-sm z-40">
          <p className="font-label text-label-sm text-on-surface-variant px-sm pb-sm uppercase">
            {ui.aria.portfolioApps}
          </p>
          <ul className="flex flex-col gap-xs">
            {appWindows.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    onOpen(item.id)
                    setOpen(false)
                  }}
                  aria-current={activeWindow === item.id ? 'page' : undefined}
                  className={`w-full flex items-center gap-sm px-sm py-xs rounded-sm border-2 font-label text-label-md text-left ${
                    activeWindow === item.id
                      ? 'border-ink bg-primary-container text-on-primary-container'
                      : 'border-transparent hover:border-ink hover:bg-surface-container-low text-ink'
                  }`}
                >
                  <Icon
                    name={item.icon}
                    className={`text-title-md ${
                      item.iconTone === 'secondary' ? 'text-secondary' : 'text-primary'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export function taskbarWindowLabel(id: WindowId) {
  return windowById[id].label
}
