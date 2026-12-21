import { queryOptions } from '@tanstack/react-query'

import { getBookConfig } from '@/api/generated/books/books'

export const bookConfigQuery = (bookId: string) =>
  queryOptions({
    queryFn: ({ signal }) => getBookConfig(bookId, { signal }),
    queryKey: ['book-config', bookId],
    staleTime: Infinity,
  })
