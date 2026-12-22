import { expect, test } from 'vitest'

import { countWords } from '@/utils/countWords/countWords'

test('countWords ignores extra spaces', () => {
  expect(['', '  ', 'one', ' two\n words '].map(countWords)).toEqual([0, 0, 1, 2])
})
