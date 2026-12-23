import { useMutation, useQueryClient } from '@tanstack/react-query'

import { importAnswers } from '@/api/answers/answers.api'
import type { TImportAnswersParams } from '@/api/answers/answers.api.types'

export const useImportAnswers = (bookId: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (backup: Omit<TImportAnswersParams, 'bookId'>) => importAnswers({ ...backup, bookId }),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ['answers', bookId] })
      return queryClient.invalidateQueries({ queryKey: ['books'] })
    },
  })
}
