import { useMutation, useQueryClient } from '@tanstack/react-query'

import { importAnswers } from '@/api/generated/books/books'
import type { AnswersBackup } from '@/api/generated/model'

export const useImportAnswers = (bookId: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (backup: AnswersBackup) => importAnswers(bookId, backup),
    onSuccess: () => {
      // Opened units keep their answers in the cache, so they have to load the restored ones.
      queryClient.removeQueries({ queryKey: ['answers', bookId] })
      return queryClient.invalidateQueries({ queryKey: ['books'] })
    },
  })
}
