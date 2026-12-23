import type { TApiBookConfig, TApiConfigExercise } from '@/api/api.types'

export const updateExercise = (
  config: TApiBookConfig,
  exerciseId: string,
  change: (exercise: TApiConfigExercise) => TApiConfigExercise,
): TApiBookConfig => ({
  ...config,
  units: config.units.map((unit) => ({
    ...unit,
    exercises: unit.exercises.map((exercise) => (exercise.id === exerciseId ? change(exercise) : exercise)),
  })),
})
