import { useEffect, useState } from 'react'

function formatIST(now: Date, withSeconds: boolean) {
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    ...(withSeconds ? { second: '2-digit' } : {}),
    hour12: false,
  }).format(now)
  const date = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  }).format(now)
  return withSeconds ? `IST ${time} · ${date}` : `IST ${time} · ${date}`
}

export function useISTClock(withSeconds = true) {
  const [clock, setClock] = useState(() => formatIST(new Date(), withSeconds))

  useEffect(() => {
    const tick = () => setClock(formatIST(new Date(), withSeconds))
    tick()
    const timer = window.setInterval(tick, 1000)
    return () => window.clearInterval(timer)
  }, [withSeconds])

  return clock
}
