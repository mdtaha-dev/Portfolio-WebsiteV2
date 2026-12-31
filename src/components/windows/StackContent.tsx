import { skillShelves, skillsHeader } from '../../data/skills'
import { ui } from '../../data/ui'
import { Badge } from '../ui/Badge'
import { Chip } from '../ui/Chip'

export function StackContent() {
  return (
    <>
      <div className="bg-surface-container-low border-b-2 border-ink px-lg py-md md:px-xl flex flex-wrap items-center justify-between gap-md">
        <div className="flex items-center gap-sm">
          <Badge>{ui.labels.toolbox}</Badge>
          <h1 className="font-headline text-headline-md text-ink">
            {skillsHeader.subtitle}
          </h1>
        </div>
        <span className="font-label text-label-md text-primary">
          {skillsHeader.shelfLabel}
        </span>
      </div>

      <div className="p-lg md:p-xl lg:p-2xl grid grid-cols-1 md:grid-cols-2 gap-lg">
        {skillShelves.map((shelf) => (
          <article
            key={shelf.number}
            className="bg-surface-container-low border-2 border-ink rounded-md os-card-shadow p-lg flex flex-col gap-md"
          >
            <header className="flex items-center justify-between gap-sm border-b-2 border-ink pb-sm">
              <div className="flex items-center gap-sm">
                <span className="font-label text-label-md text-primary tabular-nums">
                  {shelf.number}
                </span>
                <h2 className="font-headline text-headline-md text-ink">{shelf.title}</h2>
              </div>
            </header>
            <div className="flex flex-wrap gap-sm">
              {shelf.items.map((item) => (
                <Chip key={item} label={item} />
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
