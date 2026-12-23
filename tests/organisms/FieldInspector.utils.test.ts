import { expect, test } from 'vitest'

import type { TApiBookConfig, TApiConfigField } from '@/api/api.types'

import { changeFieldType, removeField } from '@/organisms/FieldInspector/FieldInspector.utils'

const box = { h: 0.1, w: 0.2, x: 0.1, y: 0.2 }
const field: TApiConfigField = { answers: ['one'], box, id: 'q1', type: 'text' }

test('changeFieldType clears answers that would not fit the new type', () => {
  const choice = changeFieldType(field, 'choice')

  expect(choice.options?.map(({ value }) => value)).toEqual(['a', 'b', 'c'])
  expect(choice.answers).toEqual([])
  expect(changeFieldType(field, 'match').answers).toEqual(field.answers)
  expect(changeFieldType({ ...choice, answers: ['b'] }, 'alternative').answers).toEqual(['b'])
  expect(changeFieldType({ ...choice, answers: ['b'] }, 'text')).toMatchObject({ answers: [], type: 'text' })
  expect(changeFieldType({ ...choice, answers: ['b'] }, 'text').options).toBeUndefined()
})

test('removeField leaves the other fields of the exercise', () => {
  const config: TApiBookConfig = {
    book: { title: 'Book' },
    media: [],
    schemaVersion: 1,
    units: [
      {
        exercises: [{ fields: [field, { ...field, id: 'q2' }], id: 'ex1', instruction: '', label: '1', page: 1 }],
        file: 'unit-1.pdf',
        number: 1,
        pageFrom: 1,
        pageTo: 1,
        title: 'Home',
      },
    ],
  }

  expect(removeField(config, 'ex1', 'q1').units[0]?.exercises[0]?.fields.map(({ id }) => id)).toEqual(['q2'])
})
