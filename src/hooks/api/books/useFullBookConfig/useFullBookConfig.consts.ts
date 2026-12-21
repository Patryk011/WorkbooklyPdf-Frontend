import { queryOptions } from '@tanstack/react-query'

import { getFullBookConfig } from '@/api/generated/books/books'

export const fullBookConfigQuery = (bookId: string, version?: number) =>
  queryOptions({
    queryFn: ({ signal }) => getFullBookConfig(bookId, { version }, { signal }),
    queryKey: ['book-config', bookId, 'full', version ?? 'latest'],
    staleTime: Infinity,
  })
