import { useMutation, useQueryClient } from '@tanstack/react-query'

import { createBook } from '@/api/api'

export const useCreateBook = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createBook,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['books'] }),
  })
}
