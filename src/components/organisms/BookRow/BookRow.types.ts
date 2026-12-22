import type { TApiBookSummary } from '@/api/api.types'

import type { TBookCoverTone } from '@/molecules/BookCover/BookCover.types'

export interface IBookRowProps {
  book: TApiBookSummary
  tone: TBookCoverTone
}
