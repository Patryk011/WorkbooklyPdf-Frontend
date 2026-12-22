import { expect, test } from 'vitest'

import type { BookConfig } from '@/api/generated/types.gen'

import {
  addFiles,
  compareWithConfig,
  countFields,
  parseConfig,
  sentPart,
} from '@/organisms/AddBookDialog/AddBookDialog.utils'

const box = { h: 0.1, w: 0.1, x: 0, y: 0 }
const config: BookConfig = {
  book: { title: 'Book' },
  media: [
    { file: 'audio/1.mp3', id: 'a1', label: '1', type: 'audio' },
    { file: 'audio/2.mp3', id: 'a2', label: '2', type: 'audio' },
  ],
  schemaVersion: 1,
  units: [
    {
      exercises: [
        {
          fields: [
            { box, id: 'f1', needsReview: true, type: 'text' },
            { box, id: 'f2', type: 'text' },
          ],
          id: 'e1',
          instruction: '',
          label: '1',
          mediaIds: ['a1'],
          page: 1,
        },
      ],
      file: 'unit-01.pdf',
      number: 1,
      pageFrom: 1,
      pageTo: 2,
      title: 'Home',
    },
  ],
}
const files = (...names: Array<string>) => names.map((name) => new File(['x'], name))
const noFiles = { config: null, media: [], units: [] }

test('addFiles sorts files into groups and replaces files with the same name', () => {
  const first = addFiles(noFiles, files('unit-10.pdf', 'unit-2.pdf', '1.mp3', 'config.json', 'notes.txt'))
  const second = addFiles(first, files('unit-2.pdf'))

  expect(second.units.map(({ name }) => name)).toEqual(['unit-2.pdf', 'unit-10.pdf'])
  expect(second.media).toHaveLength(1)
  expect(second.config?.name).toBe('config.json')
})

test('parseConfig points at the first invalid value', () => {
  expect(parseConfig(JSON.stringify(config)).config).toEqual(config)
  expect(parseConfig(JSON.stringify({ ...config, book: {} })).invalidPath).toBe('book.title')
  expect(parseConfig('{')).toEqual({ config: null, invalidPath: '' })
})

test('compareWithConfig finds missing, unknown and unassigned files', () => {
  const comparison = compareWithConfig(config, addFiles(noFiles, files('unit-02.pdf', '1.mp3')))

  expect(comparison.missingUnits).toEqual(['unit-01.pdf'])
  expect(comparison.missingMedia).toEqual(['2.mp3'])
  expect(comparison.unknownFiles.map(({ name }) => name)).toEqual(['unit-02.pdf'])
  expect(comparison.unassignedMedia).toBe(1)
})

test('countFields counts fields to review', () => {
  expect(countFields(config)).toEqual({ needsReview: 1, total: 2 })
})

test('sentPart keeps the progress of one group within its size', () => {
  expect(sentPart(50, 100, 200)).toBe(0)
  expect(sentPart(150, 100, 200)).toBe(50)
  expect(sentPart(900, 100, 200)).toBe(200)
})
