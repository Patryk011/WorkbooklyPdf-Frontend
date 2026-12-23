import { queryOptions } from '@tanstack/react-query'

import { getAnswers } from '@/api/answers/answers.api'

export const unitAnswersQuery = (bookId: string, unitNumber: number) =>
  queryOptions({
    gcTime: Infinity,
    queryFn: () => getAnswers({ bookId, unit: unitNumber }),
    queryKey: ['answers', bookId, unitNumber],
    staleTime: Infinity,
  })
