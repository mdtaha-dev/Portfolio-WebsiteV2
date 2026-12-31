import { ui } from '../../data/ui'
import { profile } from '../../data/profile'
import { education } from '../../data/education'
import { certifications } from '../../data/certifications'
import { Badge } from '../ui/Badge'
import { Icon } from '../ui/Icon'

export function AboutContent() {
  return (
    <>
      <div className="bg-surface-container-low border-b-2 border-ink px-lg py-md md:px-xl flex flex-wrap items-center justify-between gap-md">
        <div className="flex items-center gap-sm">
          <Badge>{ui.labels.profile}</Badge>
          <h1 className="font-headline text-headline-md text-ink">{profile.name}</h1>
        </div>
        <span className="font-label text-label-md text-primary">{profile.location}</span>
      </div>

      <div className="p-lg md:p-xl lg:p-2xl flex flex-col gap-xl">
        {education.map((item) => (
          <article
            key={item.institution}
            className="bg-surface-container-low border-2 border-ink rounded-md os-card-shadow p-lg flex flex-col gap-sm"
          >
            <header className="flex flex-wrap items-center justify-between gap-sm border-b-2 border-ink pb-sm">
              <div className="flex items-center gap-sm">
                <Icon name="school" className="text-title-md text-primary" />
                <h3 className="font-headline text-headline-md text-ink">{item.degree}</h3>
              </div>
              <Badge tone="primary-container" className="rounded-md tabular-nums">
                {item.period}
              </Badge>
            </header>
            <div className="flex flex-wrap items-center justify-between gap-md pt-xs">
              <p className="font-body text-body-md text-on-surface-variant">
                {item.institution}, {item.location}
              </p>
              <Badge tone="lowest" className="rounded-md tabular-nums">
                {item.result}
              </Badge>
            </div>
          </article>
        ))}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
          {certifications
            .filter((cert) => !cert.url)
            .map((cert, index) => (
              <article
                key={cert.title}
                className="h-full bg-surface-container-low border-2 border-ink rounded-md os-card-shadow p-lg flex flex-col justify-between gap-sm"
              >
                <header className="flex items-center justify-between gap-sm">
                  <span className="font-label text-label-sm text-primary uppercase">
                    {index === 0 ? 'Leadership' : 'Google Cloud'}
                  </span>
                  <Icon
                    name={index === 0 ? 'groups' : 'cloud_done'}
                    className="text-title-md text-primary"
                  />
                </header>
                <div>
                  <h3 className="font-title text-title-md text-ink">{cert.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant pt-xs">
                    {cert.detail}
                  </p>
                </div>
              </article>
            ))}

          {certifications
            .filter((cert) => cert.url)
            .map((cert) => (
              <a
                key={cert.title}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-full bg-secondary text-on-secondary border-2 border-ink rounded-md os-card-shadow p-lg flex flex-col justify-between gap-sm"
              >
                <header className="flex items-center justify-between gap-sm">
                  <span className="font-label text-label-sm text-on-secondary uppercase">
                    Certification
                  </span>
                  <Icon name="verified" className="text-title-md text-on-secondary" />
                </header>
                <div>
                  <h3 className="font-title text-title-md text-on-secondary">
                    {cert.title}
                  </h3>
                  <p className="font-label text-label-sm text-on-secondary pt-xs">
                    {cert.detail}
                  </p>
                </div>
              </a>
            ))}
        </div>
      </div>
    </>
  )
}
