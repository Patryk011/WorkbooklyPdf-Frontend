import { dayFormat, dayWithYearFormat } from './formatDay.consts'
import { formatDayMessages } from './formatDay.messages'

export const formatDay = (date: string, now = new Date()) => {
  const value = new Date(date)
  if (value.toDateString() === now.toDateString()) {
    return formatDayMessages.today
  }
  return (value.getFullYear() === now.getFullYear() ? dayFormat : dayWithYearFormat).format(value)
}
