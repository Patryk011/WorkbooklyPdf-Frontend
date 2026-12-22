import { expect, test } from 'vitest'

import {
  addField,
  assignMedia,
  changeFieldType,
  findUnassignedMedia,
  moveField,
  removeField,
  toSavedConfig,
} from '@/utils/editConfig/editConfig'

import type { BookConfig, ConfigField } from '@/api/generated/types.gen'

const box = { h: 0.1, w: 0.2, x: 0.1, y: 0.2 }
const field: ConfigField = { answers: ['one', ' '], box, id: 'u1-p4-ex1-q1', type: 'text' }
const config: BookConfig = {
  book: { title: 'Book' },
  media: [{ file: '1.mp3', id: 'a1', label: '1', type: 'audio' }],
  schemaVersion: 1,
  units: [
    {
      exercises: [
        { fields: [field], id: 'u1-p4-ex1', instruction: '', label: '1', page: 1, y: 0.1 },
        { fields: [], id: 'u1-p4-ex2', instruction: '', label: '2', page: 1, y: 0.5 },
      ],
      file: 'unit-01.pdf',
      number: 1,
      pageFrom: 4,
      pageTo: 5,
      title: 'Home',
    },
  ],
}
const exercisesOf = ({ units }: BookConfig) => units.flatMap(({ exercises }) => exercises)

test('addField puts the field in the exercise above it, with a free id', () => {
  const first = addField(config, 1, 1, { ...box, y: 0.3 })
  const second = addField(first.config, 1, 1, { ...box, y: 0.6 })

  expect(first.fieldId).toBe('u1-p4-ex1-q2')
  expect(second.fieldId).toBe('u1-p4-ex2-q1')
  expect(exercisesOf(second.config).map(({ fields }) => fields.length)).toEqual([2, 1])
})

test('addField never reuses an id that is still taken', () => {
  const two = addField(config, 1, 1, box).config
  const withoutFirst = removeField(two, 'u1-p4-ex1', 'u1-p4-ex1-q1')

  expect(addField(withoutFirst, 1, 1, box).fieldId).not.toBe('u1-p4-ex1-q2')
})

test('addField creates an exercise on a page without any', () => {
  const added = addField(config, 1, 2, box)

  expect(added.fieldId).toBe('u1-p5-ex3-q1')
  expect(exercisesOf(added.config).at(-1)).toMatchObject({ label: '3', page: 2, y: 0.2 })
})

test('moveField moves and scales the option boxes with the field', () => {
  const choice = { ...field, options: [{ box: { h: 0.1, w: 0.1, x: 0.2, y: 0.2 }, value: 'b' }] }
  const moved = moveField(choice, { h: 0.1, w: 0.4, x: 0.5, y: 0.6 })

  expect(moved.options?.[0]?.box?.x).toBeCloseTo(0.7)
  expect(moved.options?.[0]?.box?.w).toBeCloseTo(0.2)
  expect(moved.options?.[0]?.box?.y).toBeCloseTo(0.6)
})

test('changeFieldType clears answers that would not fit the new type', () => {
  const choice = changeFieldType(field, 'choice')

  expect(choice.options?.map(({ value }) => value)).toEqual(['a', 'b', 'c'])
  expect(choice.answers).toEqual([])
  expect(changeFieldType(field, 'match').answers).toEqual(field.answers)
  expect(changeFieldType({ ...choice, answers: ['b'] }, 'alternative').answers).toEqual(['b'])
  expect(changeFieldType({ ...choice, answers: ['b'] }, 'text')).toMatchObject({ answers: [], type: 'text' })
  expect(changeFieldType({ ...choice, answers: ['b'] }, 'text').options).toBeUndefined()
})

test('assignMedia takes the file off the unassigned list', () => {
  expect(findUnassignedMedia(config)).toHaveLength(1)
  expect(findUnassignedMedia(assignMedia(config, 'u1-p4-ex2', 'a1'))).toEqual([])
})

test('toSavedConfig drops blank answers', () => {
  expect(exercisesOf(toSavedConfig(config))[0]?.fields[0]?.answers).toEqual(['one'])
})
