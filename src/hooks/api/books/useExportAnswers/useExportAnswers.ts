import { useMutation } from '@tanstack/react-query'

import { downloadFile } from '@/utils/downloadFile/downloadFile'

import { exportAnswers } from '@/api/answers/answers.api'

import { toBackupFileName } from './useExportAnswers.utils'

export const useExportAnswers = () =>
  useMutation({
    mutationFn: exportAnswers,
    onSuccess: (backup) =>
      downloadFile(toBackupFileName(backup.bookTitle, new Date()), JSON.stringify(backup, null, 2), 'application/json'),
  })
