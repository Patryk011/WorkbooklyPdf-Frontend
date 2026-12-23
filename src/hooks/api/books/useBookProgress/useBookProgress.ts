import { useQuery } from '@tanstack/react-query'

import { getBookProgress } from '@/api/books/books.api'

export const useBookProgress = (bookId: string) =>
  useQuery({
    queryFn: () => getBookProgress({ bookId }),
    queryKey: ['books', bookId, 'progress'],
  })
