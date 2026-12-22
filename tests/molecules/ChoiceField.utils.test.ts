import { expect, test } from 'vitest'

import { toOptionBox } from '@/molecules/ChoiceField/ChoiceField.utils'

test('toOptionBox splits the field box when options have no box', () => {
  const box = { h: 0.1, w: 0.4, x: 0.2, y: 0.5 }
  const ownBox = { h: 0.1, w: 0.1, x: 0, y: 0 }

  expect(toOptionBox(box, [{ value: 'a' }, { value: 'b' }], 1)).toEqual({ ...box, w: 0.2, x: 0.4 })
  expect(toOptionBox(box, [{ box: ownBox, value: 'a' }], 0)).toEqual(ownBox)
})
