import type { TApiConfigUnit } from '@/api/api.types'

export const toPages = ({ number, pageFrom, pageTo }: TApiConfigUnit) =>
  Array.from({ length: pageTo - pageFrom + 1 }, (_, index) => ({ page: pageFrom + index, unitNumber: number }))
