import { useState, type FormEvent } from 'react'
import { contactChannels } from '../../data/contact'
import { ui } from '../../data/ui'
import { useISTClock } from '../../hooks/useISTClock'
import { playSound } from '../../lib/sound'
import { Icon } from '../ui/Icon'

export function ContactContent() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState<string | null>(null)
  const clock = useISTClock(false)

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)

    if (!trimmedName) {
      setError(ui.form.errorName)
      playSound('error')
      return
    }
    if (!emailValid) {
      setError(ui.form.errorEmail)
      playSound('error')
      return
    }
    if (!trimmedMessage) {
      setError(ui.form.errorMessage)
      playSound('error')
      return
    }

    setError(null)
    const subject = `${ui.form.emailSubject} ${trimmedName}`
    const body = `${trimmedMessage}\n\n— ${trimmedName} (${trimmedEmail})`
    window.location.href = `mailto:${
      contactChannels[0].value
    }?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="p-lg md:p-xl lg:p-2xl grid grid-cols-1 lg:grid-cols-[1.35fr_0.95fr] gap-xl items-start">
      <div className="flex flex-col gap-lg">
        <header className="flex flex-col gap-xs">
          <h1 className="font-headline text-headline-lg text-ink text-balance">
            {ui.form.title}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {ui.form.intro}
          </p>
        </header>

        {error && (
          <div
            role="alert"
            className="bg-secondary text-on-secondary border-2 border-ink rounded-md p-md flex items-start gap-sm"
          >
            <Icon name="error" className="text-title-md shrink-0" />
            <div className="flex flex-col gap-xs">
              <p className="font-label text-label-md">{ui.form.errorTitle}</p>
              <p className="font-body text-body-sm">{error}</p>
            </div>
          </div>
        )}

        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-md">
          <div className="flex flex-col gap-xs">
            <label htmlFor="contact-name" className="font-label text-label-md text-ink">
              {ui.form.nameLabel}
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={ui.form.namePlaceholder}
              className="w-full px-md py-sm bg-paper text-ink border-2 border-ink rounded-md font-body text-body-md placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex flex-col gap-xs">
            <label htmlFor="contact-email" className="font-label text-label-md text-ink">
              {ui.form.emailLabel}
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={ui.form.emailPlaceholder}
              className="w-full px-md py-sm bg-paper text-ink border-2 border-ink rounded-md font-body text-body-md placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex flex-col gap-xs">
            <label htmlFor="contact-message" className="font-label text-label-md text-ink">
              {ui.form.messageLabel}
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={ui.form.messagePlaceholder}
              className="w-full px-md py-sm bg-paper text-ink border-2 border-ink rounded-md font-body text-body-md placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-md pt-xs">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-sm px-xl py-md bg-primary text-on-primary border-2 border-ink rounded-md os-btn-shadow font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <Icon name="send" className="text-title-md" />
              <span>{ui.actions.sendMessage}</span>
            </button>
            <span className="font-label text-label-sm text-on-surface-variant">
              {ui.labels.directEmailNote}
            </span>
          </div>
        </form>
      </div>

      <aside
        aria-label={ui.aria.contactChannels}
        className="bg-surface-container-low border-2 border-ink rounded-md os-card-shadow p-xl flex flex-col gap-lg"
      >
        <header className="flex items-center justify-between gap-sm border-b-2 border-ink pb-sm">
          <h2 className="font-title text-title-md text-ink">{ui.labels.directChannels}</h2>
          <Icon name="alternate_email" className="text-title-md text-primary" />
        </header>

        <div className="flex flex-col gap-md">
          {contactChannels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              {...(channel.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="flex items-start gap-sm p-sm rounded-md border-2 border-ink bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary-container"
            >
              <Icon name={channel.icon} className="text-title-md text-primary shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm text-on-surface-variant">
                  {channel.label}
                </span>
                <span className="font-label text-label-md text-ink break-all">
                  {channel.value}
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="bg-secondary text-on-secondary border-2 border-ink rounded-md p-md flex items-center justify-between gap-sm">
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-on-secondary">
              {ui.labels.localTime}
            </span>
            <span className="font-label text-label-lg text-on-secondary tabular-nums">
              {clock}
            </span>
          </div>
          <Icon name="schedule" className="text-headline-md text-on-secondary" />
        </div>
      </aside>
    </div>
  )
}
