import { expect, test } from 'vitest'

import { findUnassignedMedia } from '@/utils/findUnassignedMedia/findUnassignedMedia'

import type { TApiBookConfig, TApiConfigField } from '@/api/api.types'

import { addField, assignMedia, toSavedConfig } from '@/pages/EditorPage/EditorPage.utils'

const box = { h: 0.1, w: 0.2, x: 0.1, y: 0.2 }
const field: TApiConfigField = { answers: ['one', ' '], box, id: 'u1-p4-ex1-q1', type: 'text' }
const toConfig = (fields: Array<TApiConfigField>): TApiBookConfig => ({
  book: { title: 'Book' },
  media: [{ file: '1.mp3', id: 'a1', label: '1', type: 'audio' }],
  schemaVersion: 1,
  units: [
    {
      exercises: [
        { fields, id: 'u1-p4-ex1', instruction: '', label: '1', page: 1, y: 0.1 },
        { fields: [], id: 'u1-p4-ex2', instruction: '', label: '2', page: 1, y: 0.5 },
      ],
      file: 'unit-01.pdf',
      number: 1,
      pageFrom: 4,
      pageTo: 5,
      title: 'Home',
    },
  ],
})
const config = toConfig([field])
const exercisesOf = ({ units }: TApiBookConfig) => units.flatMap(({ exercises }) => exercises)

test('addField puts the field in the exercise above it, with a free id', () => {
  const first = addField(config, 1, 1, { ...box, y: 0.3 })
  const second = addField(first.config, 1, 1, { ...box, y: 0.6 })

  expect(first.fieldId).toBe('u1-p4-ex1-q2')
  expect(second.fieldId).toBe('u1-p4-ex2-q1')
  expect(exercisesOf(second.config).map(({ fields }) => fields.length)).toEqual([2, 1])
})

test('addField never reuses an id that is still taken', () => {
  const withoutFirst = toConfig([{ ...field, id: 'u1-p4-ex1-q2' }])

  expect(addField(withoutFirst, 1, 1, box).fieldId).not.toBe('u1-p4-ex1-q2')
})

test('addField creates an exercise on a page without any', () => {
  const added = addField(config, 1, 2, box)

  expect(added.fieldId).toBe('u1-p5-ex3-q1')
  expect(exercisesOf(added.config).at(-1)).toMatchObject({ label: '3', page: 2, y: 0.2 })
})

test('assignMedia takes the file off the unassigned list', () => {
  expect(findUnassignedMedia(config)).toHaveLength(1)
  expect(findUnassignedMedia(assignMedia(config, 'u1-p4-ex2', 'a1'))).toEqual([])
})

test('toSavedConfig drops blank answers', () => {
  expect(exercisesOf(toSavedConfig(config))[0]?.fields[0]?.answers).toEqual(['one'])
})
