import { useMutation, useQueryClient } from '@tanstack/react-query'

import { saveBookPosition } from '@/api/generated/books/books'
import type { BookPosition } from '@/api/generated/model'

export const useSavePosition = (bookId: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (position: BookPosition) => saveBookPosition(bookId, position),
    onSuccess: () => queryClient.invalidateQueries({ exact: true, queryKey: ['books'], refetchType: 'none' }),
  })
}
