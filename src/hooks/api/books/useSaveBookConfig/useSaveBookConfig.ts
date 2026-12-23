import { useMutation, useQueryClient } from '@tanstack/react-query'

import { saveBookConfig } from '@/api/books/books.api'
import type { TSaveBookConfigParams } from '@/api/books/books.api.types'

export const useSaveBookConfig = (bookId: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (newConfig: Omit<TSaveBookConfigParams, 'bookId'>) => saveBookConfig({ ...newConfig, bookId }),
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
