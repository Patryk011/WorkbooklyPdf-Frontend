import { useQuery } from '@tanstack/react-query'

import { getExplanations } from '@/api/generated/sdk.gen'

export const useExplanations = (bookId: string, exerciseId: string, isEnabled: boolean) =>
  useQuery({
    enabled: isEnabled,
    queryFn: ({ signal }) => getExplanations({ path: { bookId, exerciseId }, signal }),
    queryKey: ['explanations', bookId, exerciseId],
    staleTime: Infinity,
  })
