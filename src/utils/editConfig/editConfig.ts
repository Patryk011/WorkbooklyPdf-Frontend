import { isChoiceField } from '@/utils/isChoiceField/isChoiceField'

import type { BookConfig, Box, ConfigExercise, ConfigField, FieldType } from '@/api/generated/types.gen'

export const updateExercise = (
  config: BookConfig,
  exerciseId: string,
  change: (exercise: ConfigExercise) => ConfigExercise,
): BookConfig => ({
  ...config,
  units: config.units.map((unit) => ({
    ...unit,
    exercises: unit.exercises.map((exercise) => (exercise.id === exerciseId ? change(exercise) : exercise)),
  })),
})

export const updateField = (
  config: BookConfig,
  exerciseId: string,
  fieldId: string,
  change: (field: ConfigField) => ConfigField,
) =>
  updateExercise(config, exerciseId, (exercise) => ({
    ...exercise,
    fields: exercise.fields.map((field) => (field.id === fieldId ? change(field) : field)),
  }))

export const removeField = (config: BookConfig, exerciseId: string, fieldId: string) =>
  updateExercise(config, exerciseId, (exercise) => ({
    ...exercise,
    fields: exercise.fields.filter(({ id }) => id !== fieldId),
  }))

const moveOptionBox = (box: Box, from: Box, to: Box): Box => ({
  h: (box.h / from.h) * to.h,
  w: (box.w / from.w) * to.w,
  x: to.x + ((box.x - from.x) / from.w) * to.w,
  y: to.y + ((box.y - from.y) / from.h) * to.h,
})

export const moveField = (field: ConfigField, box: Box): ConfigField => ({
  ...field,
  box,
  ...(field.options && {
    options: field.options.map((option) =>
      option.box ? { ...option, box: moveOptionBox(option.box, field.box, box) } : option,
    ),
  }),
})

export const changeFieldType = ({ options, ...field }: ConfigField, type: FieldType): ConfigField => {
  const wasChoice = isChoiceField({ ...field, options })
  if (type === 'choice') {
    const choice = { ...field, options: options ?? ['a', 'b', 'c'].map((value) => ({ value })), type }
    return wasChoice ? choice : { ...choice, answers: [] }
  }
  if (type === 'alternative' && options) {
    return { ...field, options, type }
  }
  // The answers of a choice are option letters, which mean nothing in a typed field.
  return wasChoice || type === 'open' ? { ...field, answers: [], type } : { ...field, type }
}

const nextId = (usedIds: ReadonlyArray<string>, prefix: string) => {
  const used = new Set(usedIds)
  const candidates = Array.from({ length: usedIds.length + 1 }, (_, index) => `${prefix}${index + 1}`)
  return candidates.findLast((id) => !used.has(id)) ?? `${prefix}${usedIds.length + 2}`
}

const addExercise = (config: BookConfig, unitNumber: number, pageInUnit: number, y: number) => {
  const unit = config.units.find(({ number }) => number === unitNumber)
  const id = nextId(
    unit?.exercises.map((exercise) => exercise.id) ?? [],
    `u${unitNumber}-p${(unit?.pageFrom ?? 1) + pageInUnit - 1}-ex`,
  )
  const exercise: ConfigExercise = {
    fields: [],
    id,
    instruction: '',
    label: String((unit?.exercises.length ?? 0) + 1),
    page: pageInUnit,
    y,
  }
  return {
    config: {
      ...config,
      units: config.units.map((other) =>
        other.number === unitNumber ? { ...other, exercises: [...other.exercises, exercise] } : other,
      ),
    },
    exercise,
  }
}

// The new field belongs to the closest exercise that starts above it on the page.
export const addField = (current: BookConfig, unitNumber: number, pageInUnit: number, box: Box) => {
  const onPage =
    current.units
      .find(({ number }) => number === unitNumber)
      ?.exercises.filter(({ page }) => page === pageInUnit)
      .toSorted((first, second) => (first.y ?? 0) - (second.y ?? 0)) ?? []
  const closest = onPage.findLast(({ y = 0 }) => y <= box.y) ?? onPage[0]
  const { config, exercise } = closest
    ? { config: current, exercise: closest }
    : addExercise(current, unitNumber, pageInUnit, box.y)
  const field: ConfigField = {
    answers: [],
    box,
    id: nextId(
      exercise.fields.map(({ id }) => id),
      `${exercise.id}-q`,
    ),
    needsReview: true,
    type: 'text',
  }
  return {
    config: updateExercise(config, exercise.id, ({ fields, ...rest }) => ({ ...rest, fields: [...fields, field] })),
    fieldId: field.id,
  }
}

export const assignMedia = (config: BookConfig, exerciseId: string, mediaId: string) =>
  updateExercise(config, exerciseId, ({ mediaIds = [], ...exercise }) => ({
    ...exercise,
    mediaIds: [...mediaIds, mediaId],
  }))

export const findUnassignedMedia = ({ media, units }: BookConfig) => {
  const usedIds = new Set(units.flatMap(({ exercises }) => exercises.flatMap(({ mediaIds = [] }) => mediaIds)))
  return media.filter(({ id }) => !usedIds.has(id))
}

const withoutBlankAnswers = (field: ConfigField): ConfigField =>
  field.answers ? { ...field, answers: field.answers.map((answer) => answer.trim()).filter(Boolean) } : field

export const toSavedConfig = (config: BookConfig): BookConfig => ({
  ...config,
  units: config.units.map((unit) => ({
    ...unit,
    exercises: unit.exercises.map((exercise) => ({ ...exercise, fields: exercise.fields.map(withoutBlankAnswers) })),
  })),
})
