import { formatDay } from '@/utils/formatDay/formatDay'
import { formatTime } from '@/utils/formatTime/formatTime'

export const formatDateTime = (date: string, now = new Date()) => `${formatDay(date, now)}, ${formatTime(date)}`
