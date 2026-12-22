import type { BookSummary } from '@/api/generated/types.gen'

export interface IDeleteBookDialogProps {
  book: BookSummary
  id: string
  onClose: () => void
}
