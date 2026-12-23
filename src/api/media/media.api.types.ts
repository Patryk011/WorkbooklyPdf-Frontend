import type { paths } from '@/api/schema'

export type TGetUnitPdfParams = paths['/api/units/{unitId}/pdf']['get']['parameters']['path']

export type TGetUnitPdfResponse =
  paths['/api/units/{unitId}/pdf']['get']['responses']['200']['content']['application/json']

export type TGetMediaParams = paths['/api/media/{mediaId}']['get']['parameters']['path']

export type TGetMediaResponse = paths['/api/media/{mediaId}']['get']['responses']['200']['content']['application/json']
