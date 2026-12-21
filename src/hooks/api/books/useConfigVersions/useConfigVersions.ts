import { useQuery } from '@tanstack/react-query'

import { getConfigVersions } from '@/api/generated/books/books'

export const useConfigVersions = (bookId: string) =>
  useQuery({
    queryFn: ({ signal }) => getConfigVersions(bookId, { signal }),
    queryKey: ['book-config', bookId, 'versions'],
  })
