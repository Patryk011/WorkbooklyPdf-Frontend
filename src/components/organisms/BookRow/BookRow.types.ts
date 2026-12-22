import type { BookSummary } from '@/api/generated/types.gen'

import type { TBookCoverTone } from '@/molecules/BookCover/BookCover.types'

export interface IBookRowProps {
  book: BookSummary
  tone: TBookCoverTone
}
