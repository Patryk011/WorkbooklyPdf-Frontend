import type { BookSummary } from '@/api/generated/types.gen'

import type { TBookCoverTone } from '@/molecules/BookCover/BookCover.types'

export const toCoverTones = (books: ReadonlyArray<BookSummary>): Array<TBookCoverTone> => {
  const ownBooks = books.filter(({ demo }) => !demo)
  return books.map((book) => {
    if (book.demo) {
      return 'soft'
    }
    return ownBooks.indexOf(book) % 2 ? 'dark' : 'accent'
  })
}
