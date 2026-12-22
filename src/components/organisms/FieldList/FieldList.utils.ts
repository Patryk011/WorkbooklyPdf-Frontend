import type { TApiBookConfig, TApiConfigExercise, TApiConfigField } from '@/api/api.types'

import type { IListedExercise } from './FieldList.types'

export const listExercises = (
  config: TApiBookConfig,
  isListed: (exercise: TApiConfigExercise, field: TApiConfigField, page: number) => boolean,
): Array<IListedExercise> =>
  config.units.flatMap((unit) =>
    unit.exercises
      .map((exercise) => {
        const page = unit.pageFrom + exercise.page - 1
        const fields = exercise.fields.filter((field) => isListed(exercise, field, page))
        return { exercise, fields, page, unitNumber: unit.number }
      })
      .filter(({ fields }) => fields.length > 0),
  )

export const countFields = (listed: ReadonlyArray<IListedExercise>) =>
  listed.reduce((sum, { fields }) => sum + fields.length, 0)
