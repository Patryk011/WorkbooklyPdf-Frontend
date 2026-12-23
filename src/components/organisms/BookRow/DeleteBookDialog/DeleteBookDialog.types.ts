import type { TApiBookSummary } from '@/api/api.types'

export interface IDeleteBookDialogProps {
  book: TApiBookSummary
  id: string
  onClose: () => void
}
