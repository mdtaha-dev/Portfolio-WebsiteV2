import { useState } from 'react'
import { vibeKitSample } from '../../../data/projects'
import { ui } from '../../../data/ui'
import { Icon } from '../../ui/Icon'

export function VibeKitIllustration() {
  const [themeId, setThemeId] = useState<string>(vibeKitSample.themes[0].id)
  const [deviceId, setDeviceId] = useState<string>(vibeKitSample.devices[0].id)
  const theme =
    vibeKitSample.themes.find((t) => t.id === themeId) ?? vibeKitSample.themes[0]
  const device =
    vibeKitSample.devices.find((d) => d.id === deviceId) ?? vibeKitSample.devices[0]

  const previewWidth =
    device.id === 'smartphone'
      ? 'max-w-[220px]'
      : device.id === 'tablet'
        ? 'max-w-[340px]'
        : 'max-w-full'

  return (
    <div className="flex flex-col gap-md">
      <p className="font-label text-label-sm text-on-surface-variant uppercase">
        {ui.labels.illustrative}
      </p>

      <div className="bg-surface-container-low border-2 border-ink rounded-md os-card-shadow p-md flex flex-col gap-md">
        <header className="flex flex-wrap items-center justify-between gap-sm border-b-2 border-ink pb-sm">
          <div className="flex items-center gap-xs" role="group" aria-label="Themes">
            {vibeKitSample.themes.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-label={option.id}
                aria-pressed={theme.id === option.id}
                onClick={() => setThemeId(option.id)}
                className={`w-6 h-6 rounded-full border-2 border-ink ${
                  theme.id === option.id ? 'ring-2 ring-offset-1 ring-ink' : ''
                }`}
                style={{ backgroundColor: option.color }}
              />
            ))}
          </div>
          <div className="flex items-center gap-xs" role="group" aria-label="Devices">
            {vibeKitSample.devices.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-label={option.label}
                aria-pressed={device.id === option.id}
                onClick={() => setDeviceId(option.id)}
                className={`w-8 h-8 rounded-sm border-2 border-ink flex items-center justify-center ${
                  device.id === option.id
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest text-ink'
                }`}
              >
                <Icon name={option.icon} className="text-body-md" />
              </button>
            ))}
          </div>
        </header>

        <div className={`w-full mx-auto flex flex-col gap-sm ${previewWidth}`}>
          <div
            className="border-2 border-ink rounded-md p-md flex flex-col gap-sm"
            style={{ backgroundColor: theme.heroBg }}
          >
            <span
              className="font-label text-label-sm uppercase"
              style={{ color: theme.eyebrow }}
            >
              {vibeKitSample.sections[0].number} · {vibeKitSample.sections[0].title}
            </span>
            <p className="font-title text-title-md" style={{ color: theme.title }}>
              {vibeKitSample.sections[0].detail}
            </p>
            <button
              type="button"
              className="self-start px-md py-xs rounded-sm border-2 border-ink font-label text-label-sm"
              style={{ backgroundColor: theme.ctaBg, color: theme.ctaText }}
            >
              CTA
            </button>
          </div>

          <div
            className="border-2 border-ink rounded-md p-md font-label text-label-sm"
            style={{ backgroundColor: theme.cardBg, color: theme.accent }}
          >
            {vibeKitSample.sections[1].number} · {vibeKitSample.sections[1].title}
          </div>
          <div
            className="border-2 border-ink rounded-md p-md font-label text-label-sm"
            style={{ backgroundColor: theme.cardBg, color: theme.accent }}
          >
            {vibeKitSample.sections[2].number} · {vibeKitSample.sections[2].title}
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-sm font-label text-label-sm text-on-surface-variant pt-xs border-t-2 border-ink">
            <span style={{ color: theme.accent }}>{vibeKitSample.autosaved}</span>
            <span>{vibeKitSample.published}</span>
            <span>{vibeKitSample.viewsLabel}</span>
            <span>{vibeKitSample.submissionsLabel}</span>
          </footer>
        </div>
      </div>
    </div>
  )
}
