export const EASE_OUT = [0.22, 1, 0.36, 1] as const

export const DURATIONS = {
  fast: 0.16,
  base: 0.22,
  slow: 0.28,
} as const

export const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: DURATIONS.base, ease: EASE_OUT } },
}

export const stagger = (delay = 0.05) => ({
  hidden: {},
  show: { transition: { staggerChildren: delay, delayChildren: 0.04 } },
})
