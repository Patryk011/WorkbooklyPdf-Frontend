import { expect, test } from 'vitest'

import type { TApiBookConfig, TApiConfigField } from '@/api/api.types'

import { countFields, listExercises } from '@/organisms/FieldList/FieldList.utils'

const box = { h: 0.1, w: 0.2, x: 0.1, y: 0.2 }
const field: TApiConfigField = { box, id: 'q1', type: 'text' }
const config: TApiBookConfig = {
  book: { title: 'Book' },
  media: [],
  schemaVersion: 1,
  units: [
    {
      exercises: [
        { fields: [field, { ...field, id: 'q2' }], id: 'ex1', instruction: '', label: '1', page: 1 },
        { fields: [{ ...field, id: 'q3' }], id: 'ex2', instruction: '', label: '2', page: 2 },
      ],
      file: 'unit-1.pdf',
      number: 1,
      pageFrom: 4,
      pageTo: 5,
      title: 'Home',
    },
  ],
}

test('listExercises keeps only exercises with a listed field', () => {
  const listed = listExercises(config, (_exercise, _field, page) => page === 5)

  expect(listed).toMatchObject([{ exercise: { id: 'ex2' }, page: 5, unitNumber: 1 }])
  expect(countFields(listed)).toBe(1)
  expect(countFields(listExercises(config, () => true))).toBe(3)
})
