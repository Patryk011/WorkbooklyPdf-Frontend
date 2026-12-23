import { axiosInstance } from '@/api/axiosInstance/axiosInstance'

import type { TGetMediaParams, TGetMediaResponse, TGetUnitPdfParams, TGetUnitPdfResponse } from './media.api.types'

export const getUnitPdf = ({ unitId }: TGetUnitPdfParams) =>
  axiosInstance.get<TGetUnitPdfResponse>(`/units/${unitId}/pdf`).then((response) => response.data)

export const getMedia = ({ mediaId }: TGetMediaParams) =>
  axiosInstance.get<TGetMediaResponse>(`/media/${mediaId}`).then((response) => response.data)
