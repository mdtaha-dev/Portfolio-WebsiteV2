import { experience, experienceHeader } from '../../data/experience'
import { ui } from '../../data/ui'
import { Badge } from '../ui/Badge'

export function ExperienceContent() {
  return (
    <>
      <div className="bg-surface-container-low border-b-2 border-ink px-lg py-md md:px-xl flex flex-wrap items-center justify-between gap-md">
        <div className="flex items-center gap-sm">
          <Badge>{ui.labels.timeline}</Badge>
          <h1 className="font-headline text-headline-md text-ink">
            {experienceHeader.subtitle}
          </h1>
        </div>
        <span className="font-label text-label-md text-primary tabular-nums">
          {experienceHeader.period}
        </span>
      </div>

      <div className="p-lg md:p-xl lg:p-2xl">
        <ol className="flex flex-col">
          {experience.map((item, index) => (
            <li key={`${item.role}-${item.organization}`} className="flex gap-md">
              <div className="flex flex-col items-center shrink-0" aria-hidden="true">
                <span className="w-4 h-4 mt-1 rounded-full border-2 border-ink bg-primary" />
                {index < experience.length - 1 && (
                  <span className="w-0.5 flex-1 bg-ink my-xs" />
                )}
              </div>

              <article className="flex-1 mb-xl last:mb-0 bg-surface-container-low border-2 border-ink rounded-md os-card-shadow p-lg flex flex-col gap-md">
                <header className="flex flex-wrap items-baseline justify-between gap-sm border-b-2 border-ink pb-sm">
                  <div className="flex flex-col">
                    <h2 className="font-headline text-headline-md text-ink">{item.role}</h2>
                    <p className="font-label text-label-md text-on-surface-variant">
                      {item.organization} · {item.location}
                    </p>
                  </div>
                  <span className="font-label text-label-sm text-primary tabular-nums">
                    {item.period}
                  </span>
                </header>

                {item.highlights && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                    {item.highlights.map((highlight) => (
                      <div
                        key={highlight.name}
                        className="bg-surface-container-lowest border-2 border-ink rounded-md p-md flex flex-col gap-xs"
                      >
                        <h3 className="font-title text-title-md text-primary">
                          {highlight.name}
                        </h3>
                        <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                          {highlight.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {item.bullets && (
                  <ul className="list-disc pl-lg flex flex-col gap-xs font-body text-body-md text-on-surface-variant">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}
