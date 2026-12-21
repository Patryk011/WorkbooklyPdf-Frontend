import { useMutation, useQueryClient } from '@tanstack/react-query'

import { importAnswers } from '@/api/generated/books/books'
import type { AnswersBackup } from '@/api/generated/model'

export const useImportAnswers = (bookId: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (backup: AnswersBackup) => importAnswers(bookId, backup),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['books'] }),
        queryClient.invalidateQueries({ queryKey: ['answers', bookId] }),
      ]),
  })
}
