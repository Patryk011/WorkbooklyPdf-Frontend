import { useMutation } from '@tanstack/react-query'

import { downloadFile } from '@/utils/downloadFile/downloadFile'

import { exportAnswers } from '@/api/generated/books/books'

import { toBackupFileName } from './useExportAnswers.utils'

export const useExportAnswers = () =>
  useMutation({
    mutationFn: (bookId: string) => exportAnswers(bookId),
    onSuccess: (backup) =>
      downloadFile(toBackupFileName(backup.bookTitle, new Date()), JSON.stringify(backup, null, 2), 'application/json'),
  })
