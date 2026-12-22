import { useMutation, useQueryClient } from '@tanstack/react-query'

import { importAnswers } from '@/api/generated/sdk.gen'
import type { AnswersBackup } from '@/api/generated/types.gen'

export const useImportAnswers = (bookId: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (backup: AnswersBackup) => importAnswers({ body: backup, path: { bookId } }),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ['answers', bookId] })
      return queryClient.invalidateQueries({ queryKey: ['books'] })
    },
  })
}
