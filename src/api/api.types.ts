import type { components, paths } from './schema'

export type TApiAnswer = components['schemas']['Answer']

export type TApiAnswersBackup = components['schemas']['AnswersBackup']

export type TApiBookConfig = components['schemas']['BookConfig']

export type TApiBookSummary = components['schemas']['BookSummary']

export type TApiBox = components['schemas']['Box']

export type TApiCheckScore = components['schemas']['CheckScore']

export type TApiConfigExercise = components['schemas']['ConfigExercise']

export type TApiConfigField = components['schemas']['ConfigField']

export type TApiConfigMedia = components['schemas']['ConfigMedia']

export type TApiConfigUnit = components['schemas']['ConfigUnit']

export type TApiExerciseCheck = components['schemas']['ExerciseCheck']

export type TApiFieldExplanation = components['schemas']['FieldExplanation']

export type TApiFieldOption = components['schemas']['FieldOption']

export type TApiFieldType = components['schemas']['FieldType']

export type TApiProblem = components['schemas']['Problem']

export type TApiProblemCode = components['schemas']['ProblemCode']

export type TApiRole = components['schemas']['Role']

export type TApiUnitAnswers = components['schemas']['UnitAnswers']

export type TApiUnitProgress = components['schemas']['UnitProgress']

export type TApiUser = components['schemas']['User']

export type TGetMeResponse = paths['/api/me']['get']['responses']['200']['content']['application/json']

export type TLoginParams = paths['/api/auth/login']['post']['requestBody']['content']['application/json']

export type TLoginResponse = paths['/api/auth/login']['post']['responses']['200']['content']['application/json']

export type TVerifyTotpParams = paths['/api/auth/totp']['post']['requestBody']['content']['application/json']

export type TSetupTotpResponse = paths['/api/me/totp/setup']['post']['responses']['200']['content']['application/json']

export type TConfirmTotpParams = paths['/api/me/totp/confirm']['post']['requestBody']['content']['application/json']

export type TConfirmTotpResponse =
  paths['/api/me/totp/confirm']['post']['responses']['200']['content']['application/json']

export type TGetUsersResponse = paths['/api/admin/users']['get']['responses']['200']['content']['application/json']

export type TCreateUserParams = paths['/api/admin/users']['post']['requestBody']['content']['application/json']

export type TCreateUserResponse = paths['/api/admin/users']['post']['responses']['201']['content']['application/json']

export type TGetLatestBackupResponse =
  paths['/api/backups/latest']['get']['responses']['200']['content']['application/json']

export type TGetBooksResponse = paths['/api/books']['get']['responses']['200']['content']['application/json']

export interface ICreateBookParams {
  config: File
  files: ReadonlyArray<File>
  signal: AbortSignal
  onProgress: (sentBytes: number) => void
}

export type TCreateBookResponse = paths['/api/books']['post']['responses']['201']['content']['application/json']

export type TDeleteBookParams = paths['/api/books/{bookId}']['delete']['parameters']['path']

export type TGetBookProgressParams = paths['/api/books/{bookId}/progress']['get']['parameters']['path']

export type TGetBookProgressResponse =
  paths['/api/books/{bookId}/progress']['get']['responses']['200']['content']['application/json']

export type TSaveBookPositionParams = paths['/api/books/{bookId}/position']['put']['parameters']['path'] &
  paths['/api/books/{bookId}/position']['put']['requestBody']['content']['application/json']

export type TGetBookConfigParams = paths['/api/books/{bookId}/config']['get']['parameters']['path']

export type TGetBookConfigResponse =
  paths['/api/books/{bookId}/config']['get']['responses']['200']['content']['application/json']

export type TGetFullBookConfigParams = paths['/api/books/{bookId}/config/full']['get']['parameters']['path'] &
  NonNullable<paths['/api/books/{bookId}/config/full']['get']['parameters']['query']>

export type TGetFullBookConfigResponse =
  paths['/api/books/{bookId}/config/full']['get']['responses']['200']['content']['application/json']

export type TGetConfigVersionsParams = paths['/api/books/{bookId}/config/versions']['get']['parameters']['path']

export type TGetConfigVersionsResponse =
  paths['/api/books/{bookId}/config/versions']['get']['responses']['200']['content']['application/json']

export type TSaveBookConfigParams = paths['/api/books/{bookId}/config']['put']['parameters']['path'] &
  paths['/api/books/{bookId}/config']['put']['requestBody']['content']['application/json']

export type TSaveBookConfigResponse =
  paths['/api/books/{bookId}/config']['put']['responses']['200']['content']['application/json']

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

export type TGetUnitPdfParams = paths['/api/units/{unitId}/pdf']['get']['parameters']['path']

export type TGetUnitPdfResponse =
  paths['/api/units/{unitId}/pdf']['get']['responses']['200']['content']['application/json']

export type TGetMediaParams = paths['/api/media/{mediaId}']['get']['parameters']['path']

export type TGetMediaResponse = paths['/api/media/{mediaId}']['get']['responses']['200']['content']['application/json']
