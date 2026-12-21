import { useQuery } from '@tanstack/react-query'

import { getBookProgress } from '@/api/generated/books/books'

export const useBookProgress = (bookId: string) =>
  useQuery({ queryFn: ({ signal }) => getBookProgress(bookId, { signal }), queryKey: ['books', bookId, 'progress'] })
