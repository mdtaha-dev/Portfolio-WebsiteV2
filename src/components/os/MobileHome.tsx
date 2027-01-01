import { motion, useReducedMotion } from 'motion/react'
import { profile, stats } from '../../data/profile'
import { ui } from '../../data/ui'
import { appWindows } from '../../data/windows'
import { useWindowManager } from '../../hooks/useWindowManager'
import { EASE_OUT } from '../../lib/motion'
import { Icon } from '../ui/Icon'
import { StatCard } from '../ui/StatCard'
import { ActiveWindow } from '../windows/ActiveWindow'

const tileTone = {
  primary: 'bg-surface-container-low text-primary',
  ink: 'bg-surface-container-low text-ink',
  secondary: 'bg-secondary text-on-secondary',
  terminal: 'bg-terminal-bg text-terminal-success',
}

export function MobileHome() {
  const { openWindow } = useWindowManager()
  const reduce = useReducedMotion()

  return (
    <main className="flex-1 flex flex-col gap-lg px-lg py-lg w-full max-w-md mx-auto">
      <section aria-label={ui.aria.greeting} className="flex flex-col items-start gap-sm">
        <p className="font-title text-title-md text-ink">{ui.greeting}</p>
        {profile.availability && (
          <span
            role="status"
            className="inline-flex items-center gap-sm px-md py-xs rounded-full border-2 border-ink bg-primary-container text-on-primary-container font-label text-label-md"
          >
            <span className="w-2 h-2 rounded-full bg-primary inline-block" aria-hidden="true" />
            <span>{profile.availability}</span>
          </span>
        )}
      </section>

      <ActiveWindow id="welcome" mode="mobile" showClose={false} />

      <section aria-label={ui.aria.highlights} className="grid grid-cols-2 gap-md items-stretch">
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} compact />
        ))}
      </section>

      <section aria-label={ui.aria.appsAndWindows} className="flex flex-col gap-sm">
        <span className="font-label text-label-sm text-on-surface-variant uppercase">
          {ui.apps}
        </span>
        <nav
          aria-label={ui.aria.portfolioApps}
          className="grid grid-cols-3 gap-md"
        >
          {appWindows.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              initial={reduce ? false : { opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.22,
                ease: EASE_OUT,
                delay: reduce ? 0 : Math.min(index * 0.04, 0.3),
              }}
              onClick={() => openWindow(item.id)}
              aria-label={ui.openWindowAria(item.label)}
              className="w-full p-sm rounded-md border-2 border-ink bg-surface-container-lowest os-shadow-sm flex flex-col items-center gap-xs text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <span
                className={`w-10 h-10 rounded-md border-2 border-ink flex items-center justify-center ${tileTone[item.iconTone]}`}
              >
                <Icon name={item.icon} className="text-title-md" />
              </span>
              <span className="font-label text-label-sm text-ink">{item.label}</span>
            </motion.button>
          ))}
        </nav>
      </section>
    </main>
  )
}
