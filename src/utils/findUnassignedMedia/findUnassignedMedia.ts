import type { BookConfig } from '@/api/generated/types.gen'

export const findUnassignedMedia = ({ media, units }: BookConfig) => {
  const usedIds = new Set(units.flatMap(({ exercises }) => exercises.flatMap(({ mediaIds = [] }) => mediaIds)))
  return media.filter(({ id }) => !usedIds.has(id))
}
