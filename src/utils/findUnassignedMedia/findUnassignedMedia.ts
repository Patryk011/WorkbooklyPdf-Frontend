import type { TApiBookConfig } from '@/api/api.types'

export const findUnassignedMedia = ({ media, units }: TApiBookConfig) => {
  const usedIds = new Set(units.flatMap(({ exercises }) => exercises.flatMap(({ mediaIds = [] }) => mediaIds)))
  return media.filter(({ id }) => !usedIds.has(id))
}
