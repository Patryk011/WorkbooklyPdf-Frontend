import { useMutation, useQueryClient } from '@tanstack/react-query'

import { deleteBook } from '@/api/generated/books/books'

export const useDeleteBook = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (bookId: string) => deleteBook(bookId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['books'] }),
  })
}
