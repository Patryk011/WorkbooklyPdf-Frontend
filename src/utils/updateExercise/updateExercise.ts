import type { BookConfig, ConfigExercise } from '@/api/generated/types.gen'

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
