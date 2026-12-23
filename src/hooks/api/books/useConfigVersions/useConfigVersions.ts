import { useQuery } from '@tanstack/react-query'

import { getConfigVersions } from '@/api/books/books.api'

export const useConfigVersions = (bookId: string) =>
  useQuery({
    queryFn: () => getConfigVersions({ bookId }),
    queryKey: ['book-config', bookId, 'versions'],
  })
