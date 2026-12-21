const time = new Intl.DateTimeFormat('pl', { hour: '2-digit', minute: '2-digit' })
const day = new Intl.DateTimeFormat('pl', { day: 'numeric', month: 'long' })
const dayWithYear = new Intl.DateTimeFormat('pl', { day: 'numeric', month: 'long', year: 'numeric' })

export const formatTime = (date: string) => time.format(new Date(date))

export const formatDay = (date: string, now = new Date()) => {
  const value = new Date(date)
  if (value.toDateString() === now.toDateString()) {
    return 'dziś'
  }
  return (value.getFullYear() === now.getFullYear() ? day : dayWithYear).format(value)
}

export const formatDateTime = (date: string, now = new Date()) => `${formatDay(date, now)}, ${formatTime(date)}`
