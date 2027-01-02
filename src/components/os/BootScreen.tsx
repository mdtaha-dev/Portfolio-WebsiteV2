import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ui } from '../../data/ui'
import { EASE_OUT } from '../../lib/motion'

const BOOT_KEY = 'tahaos.booted.v1'

const BOOT_LINES = [
  '> booting tahaOS v1.0 ...',
  '> loading windows ... ok',
  '> mounting projects ... ok',
  '> ready.',
]

function isFirstVisit(): boolean {
  try {
    return window.localStorage.getItem(BOOT_KEY) !== '1'
  } catch {
    return true
  }
}

export function BootScreen({ onEnter }: { onEnter: () => void }) {
  const reduce = useReducedMotion()
  const [firstVisit] = useState(isFirstVisit)
  const animateBoot = firstVisit && !reduce
  const [lines, setLines] = useState(() => (animateBoot ? 0 : BOOT_LINES.length))
  const [showButton, setShowButton] = useState(() => !animateBoot)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!animateBoot) return
    const timers = [
      window.setTimeout(() => setLines(1), 120),
      window.setTimeout(() => setLines(2), 420),
      window.setTimeout(() => setLines(3), 720),
      window.setTimeout(() => setLines(4), 1000),
      window.setTimeout(() => setShowButton(true), 1150),
    ]
    return () => timers.forEach(window.clearTimeout)
  }, [animateBoot])

  useEffect(() => {
    if (showButton) buttonRef.current?.focus({ preventScroll: true })
  }, [showButton])

  const enterButton = (
    <button
      ref={buttonRef}
      type="button"
      onClick={onEnter}
      className="min-h-11 border-2 border-terminal-fg bg-terminal-success text-ink rounded-md px-xl py-sm font-label text-label-lg hover:bg-terminal-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terminal-success"
    >
      {ui.controls.enterDesktop}
    </button>
  )

  // Returning visitors and reduced-motion users get a plain entry screen with
  // no boot animation and no motion components.
  if (!animateBoot) {
    return (
      <div
        className="fixed inset-0 z-50 bg-ink text-terminal-fg flex items-center justify-center p-lg"
        role="dialog"
        aria-modal="true"
        aria-label={ui.aria.entryScreen}
      >
        <div className="w-full max-w-sm border-2 border-terminal-fg bg-terminal-bg rounded-md os-window-shadow p-xl flex flex-col items-center gap-lg">
          <span className="font-label text-label-lg">{ui.brand}</span>
          {enterButton}
        </div>
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-ink text-terminal-fg flex items-center justify-center p-lg"
      role="dialog"
      aria-modal="true"
      aria-label={ui.aria.entryScreen}
    >
      <div className="w-full max-w-lg border-2 border-terminal-fg bg-terminal-bg rounded-md os-window-shadow overflow-hidden">
        <div className="px-md py-xs border-b-2 border-terminal-fg font-label text-label-sm flex items-center justify-between">
          <span>tahaOS boot</span>
          <span className="text-terminal-success">v1.0</span>
        </div>
        <div className="p-xl font-label text-label-md flex flex-col gap-sm min-h-[180px]">
          {BOOT_LINES.slice(0, lines).map((line) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className={line.includes('ready') ? 'text-terminal-success' : 'text-terminal-fg'}
            >
              {line}
            </motion.p>
          ))}
          {showButton ? (
            <div className="pt-sm">{enterButton}</div>
          ) : (
            <motion.span
              className="w-2 h-4 bg-terminal-success inline-block"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            />
          )}
        </div>
      </div>
    </div>
  )
}
