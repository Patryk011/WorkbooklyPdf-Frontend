import type { TApiAnswersBackup, TApiBookSummary } from '@/api/api.types'

export interface IRestoreAnswersDialogProps {
  book: TApiBookSummary
  id: string
  onClose: () => void
}

export type TBackupResult = { backup: null | TApiAnswersBackup; fileName: string }
