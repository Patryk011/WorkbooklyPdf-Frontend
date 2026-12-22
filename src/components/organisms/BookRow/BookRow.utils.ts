import type { TApiUnitProgress } from '@/api/api.types'

export const toCoverLabel = (title: string) => /\b[ABC][12]\+?/.exec(title)?.[0] ?? title.charAt(0).toUpperCase()

export const summarizeAnswers = (units: ReadonlyArray<TApiUnitProgress>) => ({
  answered: units.reduce((sum, { answered }) => sum + answered, 0),
  total: units.reduce((sum, { total }) => sum + total, 0),
})
