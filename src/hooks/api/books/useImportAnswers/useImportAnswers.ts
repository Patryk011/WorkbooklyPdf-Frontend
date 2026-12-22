import { useMutation, useQueryClient } from '@tanstack/react-query'

import { importAnswers } from '@/api/generated/sdk.gen'
import type { AnswersBackup } from '@/api/generated/types.gen'

export const useImportAnswers = (bookId: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (backup: AnswersBackup) => importAnswers({ body: backup, path: { bookId } }),
    onSuccess: () => {
      // Opened units keep their answers in the cache, so they have to load the restored ones.
      queryClient.removeQueries({ queryKey: ['answers', bookId] })
      return queryClient.invalidateQueries({ queryKey: ['books'] })
    },
  })
}
