import { expect, test } from 'vitest'

import { groupSecret } from '@/organisms/TotpSetupForm/TotpSetupForm.utils'

test('groupSecret splits the key into fours', () => {
  expect(groupSecret('ABCDEFGHIJ')).toBe('ABCD EFGH IJ')
})
