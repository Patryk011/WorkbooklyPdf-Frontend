import { useMutation, useQueryClient } from '@tanstack/react-query'

import { saveBookPosition } from '@/api/generated/sdk.gen'
import type { BookPosition } from '@/api/generated/types.gen'

export const useSavePosition = (bookId: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (position: BookPosition) => saveBookPosition({ body: position, path: { bookId } }),
    onSuccess: () => queryClient.invalidateQueries({ exact: true, queryKey: ['books'], refetchType: 'none' }),
  })
}
