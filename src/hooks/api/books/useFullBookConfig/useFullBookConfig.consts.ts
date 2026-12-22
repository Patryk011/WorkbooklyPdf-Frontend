import { queryOptions } from '@tanstack/react-query'

import { getFullBookConfig } from '@/api/generated/sdk.gen'

export const fullBookConfigQuery = (bookId: string, version?: number) =>
  queryOptions({
    queryFn: ({ signal }) => getFullBookConfig({ path: { bookId }, query: { version }, signal }),
    queryKey: ['book-config', bookId, 'full', version ?? 'latest'],
    staleTime: Infinity,
  })
