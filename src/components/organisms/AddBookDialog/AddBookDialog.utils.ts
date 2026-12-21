import type { BookConfig } from '@/api/generated/model'
import { SaveBookConfigBody } from '@/api/generated/schemas.zod'

import type { IAddBookFiles, TConfigResult } from './AddBookDialog.types'

const configSchema = SaveBookConfigBody.shape.config

const baseName = (path: string) => path.split('/').at(-1) ?? path

const byName = (first: File, second: File) => first.name.localeCompare(second.name, 'pl', { numeric: true })

const merge = (current: ReadonlyArray<File>, added: ReadonlyArray<File>) => {
  const addedNames = new Set(added.map(({ name }) => name))
  return [...current.filter(({ name }) => !addedNames.has(name)), ...added].toSorted(byName)
}

export const totalSize = (files: ReadonlyArray<File>) => files.reduce((sum, { size }) => sum + size, 0)

export const addFiles = (current: IAddBookFiles, added: ReadonlyArray<File>): IAddBookFiles => ({
  config: added.findLast(({ name }) => /\.json$/i.test(name)) ?? current.config,
  media: merge(
    current.media,
    added.filter(({ name }) => /\.(mp3|m4a|wav|ogg|mp4|webm)$/i.test(name)),
  ),
  units: merge(
    current.units,
    added.filter(({ name }) => /\.pdf$/i.test(name)),
  ),
})

export const parseConfig = (text: string): TConfigResult => {
  try {
    const { data, error } = configSchema.safeParse(JSON.parse(text))
    if (error) {
      return { config: null, invalidPath: error.issues[0]?.path.join('.') ?? '' }
    }
    return { config: data, invalidPath: null }
  } catch {
    return { config: null, invalidPath: '' }
  }
}

export const countFields = (config: BookConfig) => {
  const fields = config.units.flatMap(({ exercises }) => exercises.flatMap((exercise) => exercise.fields))
  return { needsReview: fields.filter((field) => field.needsReview).length, total: fields.length }
}

export const compareWithConfig = (config: BookConfig, { media, units }: IAddBookFiles) => {
  const unitNames = new Set(config.units.map(({ file }) => baseName(file)))
  const mediaNames = new Set(config.media.map(({ file }) => baseName(file)))
  const uploadedUnits = new Set(units.map(({ name }) => name))
  const uploadedMedia = new Set(media.map(({ name }) => name))
  const usedMediaIds = new Set(
    config.units.flatMap(({ exercises }) => exercises.flatMap(({ mediaIds = [] }) => mediaIds)),
  )

  return {
    missingMedia: [...mediaNames].filter((name) => !uploadedMedia.has(name)),
    missingUnits: [...unitNames].filter((name) => !uploadedUnits.has(name)),
    unassignedMedia: config.media.filter(({ id }) => !usedMediaIds.has(id)).length,
    unknownFiles: [
      ...units.filter(({ name }) => !unitNames.has(name)),
      ...media.filter(({ name }) => !mediaNames.has(name)),
    ],
  }
}

export const sentPart = (sentBytes: number, offset: number, size: number) =>
  Math.min(Math.max(sentBytes - offset, 0), size)
