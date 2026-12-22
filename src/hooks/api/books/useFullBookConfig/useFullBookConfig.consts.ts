import { queryOptions } from '@tanstack/react-query'

import { getFullBookConfig } from '@/api/api'

export const fullBookConfigQuery = (bookId: string, version?: number) =>
  queryOptions({
    queryFn: () => getFullBookConfig({ bookId, version }),
    queryKey: ['book-config', bookId, 'full', version ?? 'latest'],
    staleTime: Infinity,
  })
