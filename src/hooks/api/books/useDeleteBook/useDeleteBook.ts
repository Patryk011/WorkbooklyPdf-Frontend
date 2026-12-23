import { useMutation, useQueryClient } from '@tanstack/react-query'

import { deleteBook } from '@/api/books/books.api'

export const useDeleteBook = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteBook,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['books'] }),
  })
}
