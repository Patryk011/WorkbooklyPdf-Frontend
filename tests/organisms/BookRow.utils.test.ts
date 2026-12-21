import { expect, test } from 'vitest'

import { toBackupFileName } from '@/hooks/api/books/useExportAnswers/useExportAnswers.utils'

import { toCoverLabel } from '@/organisms/BookRow/BookRow.utils'

test('toCoverLabel shows the level or the first letter', () => {
  expect(toCoverLabel('English B1+ Workbook')).toBe('B1+')
  expect(toCoverLabel('grammar in use')).toBe('G')
})

test('toBackupFileName makes a safe file name', () => {
  expect(toBackupFileName('Żółty zeszyt B1+', new Date(2026, 11, 5))).toBe('zolty-zeszyt-b1-2026-12-05.json')
})
