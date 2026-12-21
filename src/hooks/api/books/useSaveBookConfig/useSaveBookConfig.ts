import { useMutation, useQueryClient } from '@tanstack/react-query'

import { saveBookConfig } from '@/api/generated/books/books'
import type { SaveBookConfigRequest } from '@/api/generated/model'

export const useSaveBookConfig = (bookId: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (body: SaveBookConfigRequest) => saveBookConfig(bookId, body),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ['answers', bookId] })
      queryClient.removeQueries({ queryKey: ['explanations', bookId] })
      return Promise.all([
        queryClient.invalidateQueries({ queryKey: ['book-config', bookId], refetchType: 'all' }),
        queryClient.invalidateQueries({ queryKey: ['books'] }),
      ])
    },
  })
}
