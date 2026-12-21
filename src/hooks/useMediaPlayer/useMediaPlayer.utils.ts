import { playbackRates } from './useMediaPlayer.consts'
import { mediaPlayerMessages as messages } from './useMediaPlayer.messages'
import type { IRepeat } from './useMediaPlayer.types'

export const nextRate = (rate: number) => playbackRates[(playbackRates.indexOf(rate) + 1) % playbackRates.length] ?? 1

export const nextRepeat = (repeat: IRepeat | null, time: number): IRepeat | null => {
  if (!repeat) {
    return { end: null, start: time }
  }
  if (repeat.end === null && time > repeat.start) {
    return { ...repeat, end: time }
  }
  return null
}

export const formatPlayTime = (seconds: number) => {
  const wholeSeconds = Number.isFinite(seconds) ? Math.floor(seconds) : 0
  return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, '0')}`
}

export const formatRate = (rate: number) => rate.toLocaleString('pl')

export const toRepeatLabel = (repeat: IRepeat | null) => {
  if (!repeat) {
    return messages.repeatStart
  }
  return repeat.end === null ? messages.repeatEnd : messages.repeatOff
}
