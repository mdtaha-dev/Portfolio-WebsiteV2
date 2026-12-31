import type { Project } from '../../types'
import { ui } from '../../data/ui'
import { ButtonLink } from '../ui/Button'
import { Chip } from '../ui/Chip'
import { MakerMemoIllustration } from './illustrations/MakerMemoIllustration'
import { SecureScopeIllustration } from './illustrations/SecureScopeIllustration'
import { VibeKitIllustration } from './illustrations/VibeKitIllustration'

function Illustration({ id }: { id: Project['id'] }) {
  if (id === 'makermemo') return <MakerMemoIllustration />
  if (id === 'vibekit') return <VibeKitIllustration />
  return <SecureScopeIllustration />
}

export function ProjectContent({
  project,
  tab,
}: {
  project: Project
  tab: 'overview' | 'built' | 'stack'
}) {
  const panelProps = {
    id: `${project.id}-panel-${tab}`,
    role: 'tabpanel' as const,
    'aria-labelledby': `${project.id}-tab-${tab}`,
  }

  if (tab === 'built') {
    return (
      <div
        {...panelProps}
        className="p-lg md:p-xl lg:p-2xl grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch"
      >
        {project.built.map((card) => (
          <article
            key={card.title}
            className="bg-surface-container-low border-2 border-ink rounded-md os-card-shadow p-lg flex flex-col gap-sm"
          >
            <h2 className="font-headline text-headline-md text-ink">{card.title}</h2>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              {card.description}
            </p>
          </article>
        ))}
      </div>
    )
  }

  if (tab === 'stack') {
    return (
      <div
        {...panelProps}
        className="p-lg md:p-xl lg:p-2xl grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch"
      >
        {project.architecture.map((card) => (
          <article
            key={card.title}
            className="bg-surface-container-low border-2 border-ink rounded-md os-card-shadow p-lg flex flex-col gap-sm"
          >
            <h2 className="font-headline text-headline-md text-ink">{card.title}</h2>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              {card.description}
            </p>
          </article>
        ))}
      </div>
    )
  }

  return (
    <div
      {...panelProps}
      className="p-lg md:p-xl lg:p-2xl grid grid-cols-1 lg:grid-cols-[1.15fr_0.95fr] gap-2xl items-start"
    >
      <div className="flex flex-col gap-xl">
        <h1 className="font-headline text-headline-lg text-ink text-balance">
          {project.tagline}
        </h1>

        <div className="flex flex-col gap-md">
          {project.overview.map((paragraph) => (
            <p
              key={paragraph}
              className="font-body text-body-md text-on-surface-variant text-pretty"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="flex flex-wrap gap-sm">
          {project.stack.map((item) => (
            <Chip key={item} label={item} />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-md">
          <ButtonLink
            icon="open_in_new"
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
          >
            {ui.actions.liveDemo}
          </ButtonLink>
          <ButtonLink
            variant="secondary"
            icon="code"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            {ui.actions.github}
          </ButtonLink>
        </div>
      </div>

      <Illustration id={project.id} />
    </div>
  )
}
