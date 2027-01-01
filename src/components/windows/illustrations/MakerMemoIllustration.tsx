import { motion, useReducedMotion } from 'motion/react'
import { makerMemoSample } from '../../../data/projects'
import { ui } from '../../../data/ui'
import { Icon } from '../../ui/Icon'
import { EASE_OUT } from '../../../lib/motion'

export function MakerMemoIllustration() {
  const reduce = useReducedMotion()

  return (
    <div className="flex flex-col gap-md">
      <p className="font-label text-label-sm text-on-surface-variant uppercase">
        {ui.labels.illustrative}
      </p>

      <div className="bg-surface-container-low border-2 border-ink rounded-md os-card-shadow p-lg flex flex-col gap-md">
        <header className="flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm">
            <Icon name="mic" className="text-title-md text-primary" />
            <span className="font-label text-label-md text-ink">
              {makerMemoSample.audioFile}
            </span>
          </div>
          <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
            {makerMemoSample.audioMeta}
          </span>
        </header>
        <svg viewBox="0 0 320 40" className="w-full h-10" aria-hidden="true">
          {Array.from({ length: 40 }, (_, i) => {
            const height = 8 + Math.abs(Math.sin(i * 0.62) * 26)
            return (
              <motion.rect
                key={i}
                x={i * 8}
                width="4"
                rx="2"
                fill="#1F6F50"
                initial={reduce ? { height, y: (40 - height) / 2 } : { height: 4, y: 18 }}
                animate={{ height, y: (40 - height) / 2 }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { duration: 0.28, ease: EASE_OUT, delay: i * 0.012 }
                }
              />
            )
          })}
        </svg>
      </div>

      <div className="flex justify-center text-primary" aria-hidden="true">
        <Icon name="arrow_downward" className="text-headline-md" />
      </div>

      <div className="bg-surface-container-lowest border-2 border-ink rounded-md os-card-shadow p-lg flex flex-col gap-md">
        <header className="flex items-center justify-between gap-sm border-b-2 border-ink pb-sm">
          <span className="font-label text-label-md text-ink">
            {makerMemoSample.draftTitle}
          </span>
          <span className="font-label text-label-sm text-primary">
            {makerMemoSample.draftMeta}
          </span>
        </header>

        <div className="bg-primary-container text-on-primary-container border-2 border-ink rounded-md p-md flex flex-col gap-xs">
          <div className="flex flex-wrap items-center justify-between gap-sm">
            <span className="font-label text-label-sm font-semibold">
              {makerMemoSample.verified.badge}
            </span>
            <span className="font-label text-label-sm">
              {makerMemoSample.verified.reference}
            </span>
          </div>
          <p className="font-body text-body-sm">{makerMemoSample.verified.text}</p>
        </div>

        <div className="bg-secondary text-on-secondary border-2 border-ink rounded-md p-md flex flex-col gap-xs">
          <div className="flex flex-wrap items-center justify-between gap-sm">
            <span className="font-label text-label-sm font-semibold">
              {makerMemoSample.flagged.badge}
            </span>
            <span className="font-label text-label-sm">
              {makerMemoSample.flagged.label}
            </span>
          </div>
          <p className="font-body text-body-sm">{makerMemoSample.flagged.text}</p>
        </div>
      </div>
    </div>
  )
}
