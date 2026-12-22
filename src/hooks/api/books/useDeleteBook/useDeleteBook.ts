import { useMutation, useQueryClient } from '@tanstack/react-query'

import { deleteBook } from '@/api/generated/sdk.gen'

export const useDeleteBook = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (bookId: string) => deleteBook({ path: { bookId } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['books'] }),
  })
}
