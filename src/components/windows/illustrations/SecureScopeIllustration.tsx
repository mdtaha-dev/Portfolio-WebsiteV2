import { secureScopeSample } from '../../../data/projects'
import { ui } from '../../../data/ui'
import { Icon } from '../../ui/Icon'

export function SecureScopeIllustration() {
  return (
    <div className="flex flex-col gap-md">
      <p className="font-label text-label-sm text-on-surface-variant uppercase">
        {ui.labels.sampleInput}
      </p>

      <div className="bg-terminal-bg text-terminal-fg border-2 border-ink rounded-md os-card-shadow overflow-hidden">
        <header className="flex items-center justify-between gap-sm border-b-2 border-outline-variant px-md py-xs font-label text-label-sm">
          <span>{secureScopeSample.logTitle}</span>
          <span className="text-secondary">{secureScopeSample.severityBadge}</span>
        </header>
        <div className="p-md font-label text-label-sm flex flex-col gap-xs tabular-nums">
          {secureScopeSample.logLines.map((line) => (
            <p
              key={line.text}
              className={
                line.flagged
                  ? 'bg-secondary text-on-secondary border-2 border-ink rounded-sm px-xs py-xs'
                  : 'text-terminal-fg'
              }
            >
              {line.text}
            </p>
          ))}
        </div>
      </div>

      <p className="font-label text-label-sm text-on-surface-variant uppercase">
        {ui.labels.exampleReport}
      </p>

      <div className="bg-surface-container-low border-2 border-ink rounded-md os-card-shadow p-lg flex flex-col gap-sm">
        <header className="flex items-center gap-sm border-b-2 border-ink pb-sm">
          <Icon name="shield" className="text-title-md text-primary" />
          <h3 className="font-title text-title-md text-ink">
            {secureScopeSample.reportTitle}
          </h3>
          <span className="ml-auto font-label text-label-sm text-secondary">
            Severity: {secureScopeSample.severity}
          </span>
        </header>
        <p className="font-body text-body-sm text-ink">{secureScopeSample.finding}</p>
        <p className="font-body text-body-sm text-primary flex items-center gap-xs">
          <Icon name="check_circle" className="text-title-md" />
          <span>{secureScopeSample.action}</span>
        </p>
      </div>
    </div>
  )
}
