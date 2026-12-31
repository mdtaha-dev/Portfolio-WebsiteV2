import type { StatItem } from '../../types'

export function StatCard({
  stat,
  compact = false,
}: {
  stat: StatItem
  compact?: boolean
}) {
  return (
    <article
      className={`h-full border-2 border-ink rounded-md p-md flex flex-col justify-between gap-xs ${
        compact
          ? 'bg-surface-container-lowest os-card-shadow'
          : 'bg-surface-container-low'
      }`}
    >
      <h3
        className={`${compact ? 'font-headline text-headline-md' : 'font-title text-title-md'} text-ink tabular-nums`}
      >
        {stat.value}
      </h3>
      <p className="font-body text-body-sm text-on-surface-variant">{stat.label}</p>
    </article>
  )
}
