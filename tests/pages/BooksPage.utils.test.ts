import { expect, test } from 'vitest'

import type { BookSummary } from '@/api/generated/types.gen'

import { toCoverTones } from '@/pages/BooksPage/BooksPage.utils'

const book = (id: string, demo: boolean): BookSummary => ({
  demo,
  edition: null,
  exerciseCount: 0,
  id,
  lastPosition: null,
  title: id,
  units: [],
})

test('toCoverTones alternates the own books and skips the demo one', () => {
  const books = [book('1', false), book('demo', true), book('2', false), book('3', false)]

  expect(toCoverTones(books)).toEqual(['accent', 'soft', 'dark', 'accent'])
})
