import type { BookConfig, ConfigExercise, ConfigField } from '@/api/generated/types.gen'

import type { IListedExercise } from './FieldList.types'

export const listExercises = (
  config: BookConfig,
  isListed: (exercise: ConfigExercise, field: ConfigField, page: number) => boolean,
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
