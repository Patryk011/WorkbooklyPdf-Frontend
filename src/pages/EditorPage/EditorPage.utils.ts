import { updateExercise } from '@/utils/updateExercise/updateExercise'

import type { TApiBookConfig, TApiBox, TApiConfigExercise, TApiConfigField } from '@/api/api.types'

const nextId = (usedIds: ReadonlyArray<string>, prefix: string) => {
  const used = new Set(usedIds)
  const candidates = Array.from({ length: usedIds.length + 1 }, (_, index) => `${prefix}${index + 1}`)
  return candidates.findLast((id) => !used.has(id)) ?? `${prefix}${usedIds.length + 2}`
}

const addExercise = (config: TApiBookConfig, unitNumber: number, pageInUnit: number, y: number) => {
  const unit = config.units.find(({ number }) => number === unitNumber)
  const id = nextId(
    unit?.exercises.map((exercise) => exercise.id) ?? [],
    `u${unitNumber}-p${(unit?.pageFrom ?? 1) + pageInUnit - 1}-ex`,
  )
  const exercise: TApiConfigExercise = {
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

export const addField = (current: TApiBookConfig, unitNumber: number, pageInUnit: number, box: TApiBox) => {
  const onPage =
    current.units
      .find(({ number }) => number === unitNumber)
      ?.exercises.filter(({ page }) => page === pageInUnit)
      .toSorted((first, second) => (first.y ?? 0) - (second.y ?? 0)) ?? []
  const closest = onPage.findLast(({ y = 0 }) => y <= box.y) ?? onPage[0]
  const { config, exercise } = closest
    ? { config: current, exercise: closest }
    : addExercise(current, unitNumber, pageInUnit, box.y)
  const field: TApiConfigField = {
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

export const assignMedia = (config: TApiBookConfig, exerciseId: string, mediaId: string) =>
  updateExercise(config, exerciseId, ({ mediaIds = [], ...exercise }) => ({
    ...exercise,
    mediaIds: [...mediaIds, mediaId],
  }))

const withoutBlankAnswers = (field: TApiConfigField): TApiConfigField =>
  field.answers ? { ...field, answers: field.answers.map((answer) => answer.trim()).filter(Boolean) } : field

export const toSavedConfig = (config: TApiBookConfig): TApiBookConfig => ({
  ...config,
  units: config.units.map((unit) => ({
    ...unit,
    exercises: unit.exercises.map((exercise) => ({ ...exercise, fields: exercise.fields.map(withoutBlankAnswers) })),
  })),
})
