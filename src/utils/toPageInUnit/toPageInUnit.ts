import type { ConfigUnit } from '@/api/generated/types.gen'

export const toPageInUnit = ({ pageFrom, pageTo }: ConfigUnit, page: number | undefined) =>
  page && page >= pageFrom && page <= pageTo ? page - pageFrom + 1 : 1
