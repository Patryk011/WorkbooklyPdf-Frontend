import { queryOptions } from '@tanstack/react-query'

import { getAnswers } from '@/api/generated/sdk.gen'

export const unitAnswersQuery = (bookId: string, unitNumber: number) =>
  queryOptions({
    gcTime: Infinity,
    queryFn: ({ signal }) => getAnswers({ path: { bookId }, query: { unit: unitNumber }, signal }),
    queryKey: ['answers', bookId, unitNumber],
    staleTime: Infinity,
  })
