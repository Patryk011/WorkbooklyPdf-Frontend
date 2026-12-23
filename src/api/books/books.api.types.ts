import type { paths } from '@/api/schema'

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
