import { useMutation, useQueryClient } from '@tanstack/react-query'

import { uploadBook } from '@/api/uploadBook/uploadBook'

export const useCreateBook = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: uploadBook,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['books'] }),
  })
}
