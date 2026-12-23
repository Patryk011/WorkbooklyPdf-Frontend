import { useQuery } from '@tanstack/react-query'

import { getBookProgress } from '@/api/api'

export const useBookProgress = (bookId: string) =>
  useQuery({
    queryFn: () => getBookProgress({ bookId }),
    queryKey: ['books', bookId, 'progress'],
  })
