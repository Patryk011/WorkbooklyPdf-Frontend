import type { BookSummary } from '@/api/generated/model'

export interface IDeleteBookDialogProps {
  book: BookSummary
  id: string
  onClose: () => void
}
