import { motion, useReducedMotion } from 'motion/react'
import { deployWidget, hero, stats, stickyNote } from '../../data/profile'
import { ui } from '../../data/ui'
import { useWindowManager } from '../../hooks/useWindowManager'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { StatCard } from '../ui/StatCard'
import { EASE_OUT, stagger, fadeUp } from '../../lib/motion'

export function WelcomeContent() {
  const { openWindow } = useWindowManager()
  const reduce = useReducedMotion()

  return (
    <motion.div
      className="p-lg md:p-xl lg:p-2xl flex flex-col gap-xl"
      variants={stagger(0.06)}
      initial={reduce ? false : 'hidden'}
      animate="show"
    >
      <motion.div className="flex flex-col gap-md" variants={fadeUp}>
        <span className="font-label text-label-md text-primary">{hero.eyebrow}</span>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
          {hero.headlineLead}{' '}
          <span className="relative inline-block px-sm">
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 bg-secondary border-2 border-ink rounded-sm"
              style={{ originX: 0 }}
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.28, ease: EASE_OUT, delay: 0.18 }}
            />
            <span className="relative text-on-secondary">{hero.headlineHighlight}</span>
          </span>{' '}
          {hero.headlineTail}
        </h1>
        <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty max-w-prose">
          {hero.body}
        </p>
      </motion.div>

      <motion.div
        className="flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center gap-md"
        variants={fadeUp}
      >
        <Button onClick={() => openWindow('makermemo')} className="w-full md:w-auto">
          {ui.actions.seeProjects}
        </Button>
        <Button
          variant="secondary"
          onClick={() => openWindow('contact')}
          className="w-full md:w-auto"
        >
          {ui.actions.sayHello}
        </Button>
      </motion.div>

      <motion.div
        className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-md items-stretch pt-sm border-t-2 border-ink"
        variants={fadeUp}
      >
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </motion.div>

      <motion.div
        className="hidden md:grid grid-cols-1 md:grid-cols-[1.25fr_1fr] gap-xl items-start"
        variants={fadeUp}
      >
        <aside
          aria-label={ui.aria.deployTerminal}
          className="bg-terminal-bg text-terminal-fg border-2 border-ink rounded-md os-card-shadow overflow-hidden"
        >
          <div className="border-b-2 border-outline-variant px-md py-xs flex items-center justify-between gap-sm">
            <span className="font-label text-label-sm text-terminal-fg">
              {deployWidget.title}
            </span>
            <span className="inline-flex items-center gap-xs font-label text-label-sm text-terminal-success">
              <span className="w-2 h-2 rounded-full bg-terminal-success inline-block" aria-hidden="true" />
              {deployWidget.status}
            </span>
          </div>
          <div className="p-md font-label text-label-md flex flex-col gap-xs tabular-nums">
            {deployWidget.lines.map((line) => (
              <p
                key={line.text}
                className={
                  line.tone === 'success'
                    ? 'text-terminal-success'
                    : line.tone === 'accent'
                      ? 'text-secondary'
                      : 'text-terminal-fg'
                }
              >
                {line.text}
              </p>
            ))}
          </div>
        </aside>

        <article className="bg-secondary text-on-secondary border-2 border-ink rounded-md os-card-shadow p-lg flex flex-col gap-sm">
          <header className="flex items-center justify-between gap-sm">
            <span className="font-label text-label-sm uppercase text-on-secondary">
              {stickyNote.label}
            </span>
            <Icon name="push_pin" className="text-title-md text-on-secondary" />
          </header>
          <p className="font-title text-title-md text-on-secondary">{stickyNote.title}</p>
          <footer className="pt-xs border-t-2 border-ink flex items-center justify-between">
            <span className="font-label text-label-sm text-on-secondary">
              {stickyNote.code} · {stickyNote.date}
            </span>
            <span className="font-label text-label-sm text-on-secondary">
              {stickyNote.status}
            </span>
          </footer>
        </article>
      </motion.div>
    </motion.div>
  )
}
