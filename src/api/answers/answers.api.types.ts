import type { paths } from '@/api/schema'

export type TExportAnswersParams = paths['/api/books/{bookId}/export']['get']['parameters']['path']

export type TExportAnswersResponse =
  paths['/api/books/{bookId}/export']['get']['responses']['200']['content']['application/json']

export type TImportAnswersParams = paths['/api/books/{bookId}/import']['post']['parameters']['path'] &
  paths['/api/books/{bookId}/import']['post']['requestBody']['content']['application/json']

export type TGetAnswersParams = paths['/api/books/{bookId}/answers']['get']['parameters']['path'] &
  paths['/api/books/{bookId}/answers']['get']['parameters']['query']

export type TGetAnswersResponse =
  paths['/api/books/{bookId}/answers']['get']['responses']['200']['content']['application/json']

export type TSaveAnswersParams = paths['/api/books/{bookId}/answers']['put']['parameters']['path'] &
  paths['/api/books/{bookId}/answers']['put']['requestBody']['content']['application/json']

export type TSaveAnswersResponse =
  paths['/api/books/{bookId}/answers']['put']['responses']['200']['content']['application/json']

export type TCheckExerciseParams =
  paths['/api/books/{bookId}/exercises/{exerciseId}/check']['post']['parameters']['path']

export type TCheckExerciseResponse =
  paths['/api/books/{bookId}/exercises/{exerciseId}/check']['post']['responses']['200']['content']['application/json']

export type TGetExplanationsParams =
  paths['/api/books/{bookId}/exercises/{exerciseId}/explanations']['get']['parameters']['path']

export type TGetExplanationsResponse =
  paths['/api/books/{bookId}/exercises/{exerciseId}/explanations']['get']['responses']['200']['content']['application/json']
