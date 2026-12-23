import { axiosInstance } from '@/api/axiosInstance/axiosInstance'
import { toBookUrl } from '@/api/toBookUrl/toBookUrl'

import type {
  ICreateBookParams,
  TCreateBookResponse,
  TDeleteBookParams,
  TGetBookConfigParams,
  TGetBookConfigResponse,
  TGetBookProgressParams,
  TGetBookProgressResponse,
  TGetBooksResponse,
  TGetConfigVersionsParams,
  TGetConfigVersionsResponse,
  TGetFullBookConfigParams,
  TGetFullBookConfigResponse,
  TGetLatestBackupResponse,
  TSaveBookConfigParams,
  TSaveBookConfigResponse,
  TSaveBookPositionParams,
} from './books.api.types'

export const getBooks = () => axiosInstance.get<TGetBooksResponse>('/books').then((response) => response.data)

export const createBook = ({ config, files, onProgress, signal }: ICreateBookParams) => {
  const body = new FormData()
  body.append('config', config)
  files.forEach((file) => body.append('files', file))

  return axiosInstance
    .post<TCreateBookResponse>('/books', body, { onUploadProgress: ({ loaded }) => onProgress(loaded), signal })
    .then((response) => response.data)
}

export const deleteBook = ({ bookId }: TDeleteBookParams) =>
  axiosInstance.delete(toBookUrl(bookId)).then(() => undefined)

export const getBookProgress = ({ bookId }: TGetBookProgressParams) =>
  axiosInstance.get<TGetBookProgressResponse>(`${toBookUrl(bookId)}/progress`).then((response) => response.data)

export const saveBookPosition = ({ bookId, ...params }: TSaveBookPositionParams) =>
  axiosInstance.put(`${toBookUrl(bookId)}/position`, params).then(() => undefined)

export const getBookConfig = ({ bookId }: TGetBookConfigParams) =>
  axiosInstance.get<TGetBookConfigResponse>(`${toBookUrl(bookId)}/config`).then((response) => response.data)

export const getFullBookConfig = ({ bookId, ...params }: TGetFullBookConfigParams) =>
  axiosInstance
    .get<TGetFullBookConfigResponse>(`${toBookUrl(bookId)}/config/full`, { params })
    .then((response) => response.data)

export const getConfigVersions = ({ bookId }: TGetConfigVersionsParams) =>
  axiosInstance
    .get<TGetConfigVersionsResponse>(`${toBookUrl(bookId)}/config/versions`)
    .then((response) => response.data)

export const saveBookConfig = ({ bookId, ...params }: TSaveBookConfigParams) =>
  axiosInstance.put<TSaveBookConfigResponse>(`${toBookUrl(bookId)}/config`, params).then((response) => response.data)

export const getLatestBackup = () =>
  axiosInstance.get<TGetLatestBackupResponse>('/backups/latest').then((response) => response.data)
