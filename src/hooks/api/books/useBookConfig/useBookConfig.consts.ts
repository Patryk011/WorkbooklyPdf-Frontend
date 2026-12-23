import { queryOptions } from '@tanstack/react-query'

import { getBookConfig } from '@/api/books/books.api'

export const bookConfigQuery = (bookId: string) =>
  queryOptions({
    queryFn: () => getBookConfig({ bookId }),
    queryKey: ['book-config', bookId],
    staleTime: Infinity,
  })
