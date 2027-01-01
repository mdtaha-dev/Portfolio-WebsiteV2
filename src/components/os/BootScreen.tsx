import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { EASE_OUT } from '../../lib/motion'

const BOOT_LINES = [
  '> booting tahaOS v1.0 ...',
  '> loading windows ... ok',
  '> mounting projects ... ok',
  '> ready.',
]

export function BootScreen({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion()
  const [lines, setLines] = useState(0)

  useEffect(() => {
    if (reduce) {
      onDone()
      return
    }
    const timers = [
      window.setTimeout(() => setLines(1), 120),
      window.setTimeout(() => setLines(2), 420),
      window.setTimeout(() => setLines(3), 720),
      window.setTimeout(() => setLines(4), 1000),
      window.setTimeout(onDone, 1700),
    ]
    return () => timers.forEach(window.clearTimeout)
  }, [onDone, reduce])

  if (reduce) return null

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-ink text-terminal-fg flex items-center justify-center p-lg"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2, ease: EASE_OUT } }}
      aria-label="Boot screen"
      role="status"
    >
      <button
        type="button"
        onClick={onDone}
        className="absolute top-lg right-lg font-label text-label-md border-2 border-terminal-fg px-md py-xs rounded-md hover:bg-terminal-fg hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terminal-success"
      >
        Skip
      </button>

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
          <motion.span
            className="w-2 h-4 bg-terminal-success inline-block"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
          />
        </div>
      </div>
    </motion.div>
  )
}
