import type { ConfigUnit } from '@/api/generated/types.gen'

export const toPages = ({ number, pageFrom, pageTo }: ConfigUnit) =>
  Array.from({ length: pageTo - pageFrom + 1 }, (_, index) => ({ page: pageFrom + index, unitNumber: number }))
