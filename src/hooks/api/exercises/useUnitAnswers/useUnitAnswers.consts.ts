import { queryOptions } from '@tanstack/react-query'

import { getAnswers } from '@/api/generated/exercises/exercises'

// The cached answers include unsaved typing, so they are never refetched over it.
export const unitAnswersQuery = (bookId: string, unitNumber: number) =>
  queryOptions({
    gcTime: Infinity,
    queryFn: ({ signal }) => getAnswers(bookId, { unit: unitNumber }, { signal }),
    queryKey: ['answers', bookId, unitNumber],
    staleTime: Infinity,
  })
