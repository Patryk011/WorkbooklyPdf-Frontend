import { useQuery } from '@tanstack/react-query'

import { getExplanations } from '@/api/answers/answers.api'

export const useExplanations = (bookId: string, exerciseId: string, isEnabled: boolean) =>
  useQuery({
    enabled: isEnabled,
    queryFn: () => getExplanations({ bookId, exerciseId }),
    queryKey: ['explanations', bookId, exerciseId],
    staleTime: Infinity,
  })
