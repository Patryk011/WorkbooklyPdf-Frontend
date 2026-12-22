import { queryOptions } from '@tanstack/react-query'

import { getBookConfig } from '@/api/generated/sdk.gen'

export const bookConfigQuery = (bookId: string) =>
  queryOptions({
    queryFn: ({ signal }) => getBookConfig({ path: { bookId }, signal }),
    queryKey: ['book-config', bookId],
    staleTime: Infinity,
  })
