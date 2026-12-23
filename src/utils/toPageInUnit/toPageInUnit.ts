import type { TApiConfigUnit } from '@/api/api.types'

export const toPageInUnit = ({ pageFrom, pageTo }: TApiConfigUnit, page: number | undefined) =>
  page && page >= pageFrom && page <= pageTo ? page - pageFrom + 1 : 1
