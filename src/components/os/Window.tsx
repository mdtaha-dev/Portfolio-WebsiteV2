import type { ReactNode } from 'react'
import { ui } from '../../data/ui'
import { useWindowManager } from '../../hooks/useWindowManager'
import { Icon } from '../ui/Icon'

interface WindowProps {
  id: string
  title: string
  path?: string
  category?: string
  subHeader?: ReactNode
  subHeaderClassName?: string
  bodyClassName?: string
  showClose?: boolean
  children: ReactNode
}

/**
 * The single OS window frame used by every screen on both layouts.
 * >= 768px: bordered desktop window with 3 dots and hard offset shadow.
 * < 768px: full-screen sheet with sticky title bar and 44px close button.
 */
export function Window({
  id,
  title,
  path,
  category,
  subHeader,
  subHeaderClassName = '',
  bodyClassName = '',
  showClose = true,
  children,
}: WindowProps) {
  const { closeWindow } = useWindowManager()
  const titleId = `window-title-${id}`

  return (
    <section
      aria-labelledby={titleId}
      className="w-full max-md:border-0 max-md:rounded-none max-md:shadow-none bg-surface-container-lowest border-2 border-ink rounded-md md:os-window-shadow overflow-hidden"
    >
      <header className="sticky top-0 z-30 bg-surface-container border-b-2 border-ink px-lg py-sm flex items-center justify-between gap-md">
        <div className="flex items-center gap-sm min-w-0">
          <div className="hidden md:flex items-center gap-sm" aria-hidden="true">
            <span className="w-3 h-3 rounded-full bg-secondary border-2 border-ink inline-block" />
            <span className="w-3 h-3 rounded-full bg-primary border-2 border-ink inline-block" />
            <span className="w-3 h-3 rounded-full bg-surface-container-lowest border-2 border-ink inline-block" />
          </div>
          {category && (
            <span className="md:hidden px-sm py-xs rounded-sm border-2 border-ink bg-secondary text-on-secondary font-label text-label-sm shrink-0">
              {category}
            </span>
          )}
          <h2
            id={titleId}
            className="font-label text-label-lg md:text-label-md text-ink truncate"
          >
            {title}
          </h2>
        </div>

        {path && (
          <span className="hidden md:inline font-label text-label-sm text-on-surface-variant shrink-0">
            {path}
          </span>
        )}

        {showClose && (
          <button
            type="button"
            onClick={closeWindow}
            aria-label={`${ui.closeWindow}: ${title}`}
            className="md:hidden w-11 h-11 shrink-0 rounded-md border-2 border-ink bg-surface-container-lowest text-ink os-shadow-sm flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <Icon name="close" className="text-headline-md" />
          </button>
        )}
      </header>

      {subHeader && (
        <div
          className={`bg-surface-container-low border-b-2 border-ink px-lg py-sm md:px-xl md:py-md ${subHeaderClassName}`}
        >
          {subHeader}
        </div>
      )}

      <div className={bodyClassName}>{children}</div>
    </section>
  )
}
