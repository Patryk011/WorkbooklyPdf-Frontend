import type { AnswersBackup, BookSummary } from '@/api/generated/types.gen'

export interface IRestoreAnswersDialogProps {
  book: BookSummary
  id: string
  onClose: () => void
}

export type TBackupResult = { backup: AnswersBackup | null; fileName: string }
