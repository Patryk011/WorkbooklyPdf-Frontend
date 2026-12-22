import type { UnitProgress } from '@/api/generated/types.gen'

export const toCoverLabel = (title: string) => /\b[ABC][12]\+?/.exec(title)?.[0] ?? title.charAt(0).toUpperCase()

export const summarizeAnswers = (units: ReadonlyArray<UnitProgress>) => ({
  answered: units.reduce((sum, { answered }) => sum + answered, 0),
  total: units.reduce((sum, { total }) => sum + total, 0),
})
