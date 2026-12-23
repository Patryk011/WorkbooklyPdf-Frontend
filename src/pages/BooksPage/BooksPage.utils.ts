import type { TApiBookSummary } from '@/api/api.types'

import type { TBookCoverTone } from '@/molecules/BookCover/BookCover.types'

export const toCoverTones = (books: ReadonlyArray<TApiBookSummary>): Array<TBookCoverTone> => {
  const ownBooks = books.filter(({ demo }) => !demo)
  return books.map((book) => {
    if (book.demo) {
      return 'soft'
    }
    return ownBooks.indexOf(book) % 2 ? 'dark' : 'accent'
  })
}
