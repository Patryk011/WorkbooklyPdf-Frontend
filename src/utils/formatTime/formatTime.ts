import { timeFormat } from './formatTime.consts'

export const formatTime = (date: string) => timeFormat.format(new Date(date))
