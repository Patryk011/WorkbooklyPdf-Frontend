import { expect, test } from 'vitest'

import { toBackupFileName } from '@/hooks/api/books/useExportAnswers/useExportAnswers.utils'

test('toBackupFileName makes a safe file name', () => {
  expect(toBackupFileName('Żółty zeszyt B1+', new Date(2026, 11, 5))).toBe('zolty-zeszyt-b1-2026-12-05.json')
  expect(toBackupFileName('???', new Date(2026, 11, 5))).toBe('book-2026-12-05.json')
})
