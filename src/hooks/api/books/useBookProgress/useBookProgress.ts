import { useQuery } from '@tanstack/react-query'

import { getBookProgress } from '@/api/generated/sdk.gen'

export const useBookProgress = (bookId: string) =>
  useQuery({
    queryFn: ({ signal }) => getBookProgress({ path: { bookId }, signal }),
    queryKey: ['books', bookId, 'progress'],
  })
