import { expect, test } from 'vitest'

import { parseBackup } from '@/organisms/BookRow/RestoreAnswersDialog/RestoreAnswersDialog.utils'

test('parseBackup rejects files that are not a backup', () => {
  expect(['{', '{}', '[]'].map(parseBackup)).toEqual([null, null, null])
})
