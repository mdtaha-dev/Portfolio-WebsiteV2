import { certifications } from '../../data/certifications'
import { education } from '../../data/education'
import { experience } from '../../data/experience'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { ui } from '../../data/ui'
import { Badge } from '../ui/Badge'
import { ButtonLink } from '../ui/Button'

export function ResumeContent() {
  return (
    <>
      <div className="bg-surface-container-low border-b-2 border-ink px-lg py-md md:px-xl flex flex-wrap items-center justify-between gap-md">
        <div className="flex items-center gap-sm">
          <Badge>{ui.labels.document}</Badge>
          <span className="font-label text-label-md text-on-surface-variant">
            {profile.resumeDocument}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-md">
          <ButtonLink
            size="sm"
            icon="download"
            href={profile.resumePdf}
            download
          >
            {ui.actions.downloadResume}
          </ButtonLink>
          <ButtonLink
            size="sm"
            variant="secondary"
            icon="open_in_new"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            {ui.actions.linkedin}
          </ButtonLink>
        </div>
      </div>

      <div className="bg-surface-container-low p-lg md:p-xl flex justify-center">
        <article className="relative w-full max-w-2xl bg-surface-container-lowest border-2 border-ink os-card-shadow p-xl lg:p-2xl flex flex-col gap-lg">
          <div
            className="absolute top-0 right-0 w-10 h-10 bg-paper border-l-2 border-b-2 border-ink flex items-end justify-start"
            aria-hidden="true"
          >
            <svg viewBox="0 0 40 40" className="w-full h-full">
              <polygon points="0,0 40,40 0,40" fill="#EBE8DF" stroke="#171A17" strokeWidth="2" />
            </svg>
          </div>

          <header className="border-b-2 border-ink pb-md pr-10 flex flex-col gap-xs">
            <h1 className="font-headline text-headline-lg text-ink">{profile.name}</h1>
            <p className="font-title text-title-md text-primary">{profile.role}</p>
            <p className="font-label text-label-sm text-on-surface-variant">
              {profile.shortLocation} · taha.dev · {profile.githubLabel} · {profile.linkedinLabel}
            </p>
          </header>

          <section className="flex flex-col gap-xs">
            <h2 className="font-label text-label-sm uppercase text-primary">Summary</h2>
            <p className="font-body text-body-sm text-ink text-pretty">{profile.summary}</p>
          </section>

          <section className="flex flex-col gap-sm">
            <h2 className="font-label text-label-sm uppercase text-primary">Experience</h2>
            {experience.slice(0, 2).map((item) => (
              <div key={item.organization} className="flex flex-col gap-xs">
                <div className="flex items-baseline justify-between gap-sm">
                  <span className="font-title text-title-md text-ink">
                    {item.role} · {item.organization}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant tabular-nums shrink-0">
                    {item.period}
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {item.preview}
                </p>
              </div>
            ))}
          </section>

          <section className="flex flex-col gap-xs">
            <h2 className="font-label text-label-sm uppercase text-primary">Projects</h2>
            <ul className="flex flex-col gap-xs font-body text-body-sm text-ink">
              {projects.map((project) => (
                <li key={project.id}>
                  <strong>{project.name}</strong> — {project.preview}
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-xs border-t-2 border-ink pt-md">
            <h2 className="font-label text-label-sm uppercase text-primary">
              Education &amp; Certifications
            </h2>
            {education.slice(0, 1).map((item) => (
              <div
                key={item.institution}
                className="flex flex-wrap items-baseline justify-between gap-sm"
              >
                <span className="font-body text-body-sm text-ink">
                  {item.degree}, {item.institution}, {item.location} ({item.result})
                </span>
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                  {item.period}
                </span>
              </div>
            ))}
            <p className="font-label text-label-sm text-on-surface-variant">
              {certifications.map((cert) => cert.title).join(' · ')}
            </p>
          </section>
        </article>
      </div>
    </>
  )
}
