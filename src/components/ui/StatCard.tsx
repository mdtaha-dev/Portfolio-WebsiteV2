import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import type { StatItem } from '../../types'
import { EASE_OUT } from '../../lib/motion'

function parseStat(value: string) {
  const match = value.match(/^(\d+)(.*)$/)
  if (!match) return { target: 0, suffix: value }
  return { target: Number(match[1]), suffix: match[2] }
}

export function StatCard({
  stat,
  compact = false,
}: {
  stat: StatItem
  compact?: boolean
}) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20px' })
  const { target, suffix } = parseStat(stat.value)
  const [display, setDisplay] = useState(reduce ? target : 0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setDisplay(target)
      return
    }
    const controls = animate(0, target, {
      duration: 0.28,
      ease: EASE_OUT,
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, target])

  return (
    <article
      className={`h-full border-2 border-ink rounded-md p-md flex flex-col justify-between gap-xs ${
        compact
          ? 'bg-surface-container-lowest os-card-shadow'
          : 'bg-surface-container-low'
      }`}
    >
      <h3
        ref={ref}
        className={`${compact ? 'font-headline text-headline-md' : 'font-title text-title-md'} text-ink tabular-nums`}
      >
        {inView || reduce ? `${display}${suffix}` : stat.value}
      </h3>
      <p className="font-body text-body-sm text-on-surface-variant">{stat.label}</p>
    </article>
  )
}
