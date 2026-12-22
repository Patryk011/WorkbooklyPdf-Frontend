import { expect, test } from 'vitest'

import { addOption } from '@/organisms/FieldInspector/OptionList/OptionList.utils'

const box = { h: 0.1, w: 0.2, x: 0.1, y: 0.2 }

test('addOption takes the first free letter and drops the old places', () => {
  expect(addOption([{ box, text: 'one', value: 'a' }, { value: 'c' }])).toEqual([
    { text: 'one', value: 'a' },
    { value: 'c' },
    { value: 'b' },
  ])
})

test('addOption stops after the last letter', () => {
  const all = [...'abcdefghijklmnopqrstuvwxyz'].map((value) => ({ value }))

  expect(addOption(all)).toEqual(all)
})
