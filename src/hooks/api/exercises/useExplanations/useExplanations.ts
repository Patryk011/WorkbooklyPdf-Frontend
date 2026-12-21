import { useQuery } from '@tanstack/react-query'

import { getExplanations } from '@/api/generated/exercises/exercises'

export const useExplanations = (bookId: string, exerciseId: string, isEnabled: boolean) =>
  useQuery({
    enabled: isEnabled,
    queryFn: ({ signal }) => getExplanations(bookId, exerciseId, { signal }),
    queryKey: ['explanations', bookId, exerciseId],
    staleTime: Infinity,
  })
