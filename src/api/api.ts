import axios, { isAxiosError } from 'axios'

import type {
  ICreateBookParams,
  TApiProblem,
  TCheckExerciseParams,
  TCheckExerciseResponse,
  TConfirmTotpParams,
  TConfirmTotpResponse,
  TCreateBookResponse,
  TCreateUserParams,
  TCreateUserResponse,
  TDeleteBookParams,
  TExportAnswersParams,
  TExportAnswersResponse,
  TGetAnswersParams,
  TGetAnswersResponse,
  TGetBookConfigParams,
  TGetBookConfigResponse,
  TGetBookProgressParams,
  TGetBookProgressResponse,
  TGetBooksResponse,
  TGetConfigVersionsParams,
  TGetConfigVersionsResponse,
  TGetExplanationsParams,
  TGetExplanationsResponse,
  TGetFullBookConfigParams,
  TGetFullBookConfigResponse,
  TGetLatestBackupResponse,
  TGetMediaParams,
  TGetMediaResponse,
  TGetMeResponse,
  TGetUnitPdfParams,
  TGetUnitPdfResponse,
  TGetUsersResponse,
  TImportAnswersParams,
  TLoginParams,
  TLoginResponse,
  TSaveAnswersParams,
  TSaveAnswersResponse,
  TSaveBookConfigParams,
  TSaveBookConfigResponse,
  TSaveBookPositionParams,
  TSetupTotpResponse,
  TVerifyTotpParams,
} from './api.types'

const axiosInstance = axios.create({
  baseURL: '/api',
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
})

const toBookUrl = (bookId: string) => `/books/${encodeURIComponent(bookId)}`

export const getApiProblem = (error: unknown): null | TApiProblem => {
  if (!isAxiosError<TApiProblem>(error) || !error.response) {
    return null
  }
  return { ...error.response.data, status: error.response.status }
}

export const getMe = () =>
  axiosInstance
    .get<TGetMeResponse>('/me')
    .then((response) => response.data)
    .catch((error: unknown) => {
      if (getApiProblem(error)?.status === 401) {
        return null
      }
      throw error
    })

export const login = (params: TLoginParams) =>
  axiosInstance.post<TLoginResponse>('/auth/login', params).then((response) => response.data)

export const loginDemo = () => axiosInstance.post('/auth/demo').then(() => undefined)

export const verifyTotp = (params: TVerifyTotpParams) => axiosInstance.post('/auth/totp', params).then(() => undefined)

export const logout = () => axiosInstance.post('/auth/logout').then(() => undefined)

export const setupTotp = () =>
  axiosInstance.post<TSetupTotpResponse>('/me/totp/setup').then((response) => response.data)

export const confirmTotp = (params: TConfirmTotpParams) =>
  axiosInstance.post<TConfirmTotpResponse>('/me/totp/confirm', params).then((response) => response.data)

export const getUsers = () => axiosInstance.get<TGetUsersResponse>('/admin/users').then((response) => response.data)

export const createUser = (params: TCreateUserParams) =>
  axiosInstance.post<TCreateUserResponse>('/admin/users', params).then((response) => response.data)

export const getLatestBackup = () =>
  axiosInstance.get<TGetLatestBackupResponse>('/backups/latest').then((response) => response.data)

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

export const exportAnswers = ({ bookId }: TExportAnswersParams) =>
  axiosInstance.get<TExportAnswersResponse>(`${toBookUrl(bookId)}/export`).then((response) => response.data)

export const importAnswers = ({ bookId, ...params }: TImportAnswersParams) =>
  axiosInstance.post(`${toBookUrl(bookId)}/import`, params).then(() => undefined)

export const getAnswers = ({ bookId, ...params }: TGetAnswersParams) =>
  axiosInstance.get<TGetAnswersResponse>(`${toBookUrl(bookId)}/answers`, { params }).then((response) => response.data)

export const saveAnswers = ({ bookId, ...params }: TSaveAnswersParams) =>
  axiosInstance
    .put<TSaveAnswersResponse>(`${toBookUrl(bookId)}/answers`, params, {
      adapter: 'fetch',
      fetchOptions: { keepalive: true },
    })
    .then((response) => response.data)

export const checkExercise = ({ bookId, exerciseId }: TCheckExerciseParams) =>
  axiosInstance
    .post<TCheckExerciseResponse>(`${toBookUrl(bookId)}/exercises/${encodeURIComponent(exerciseId)}/check`)
    .then((response) => response.data)

export const getExplanations = ({ bookId, exerciseId }: TGetExplanationsParams) =>
  axiosInstance
    .get<TGetExplanationsResponse>(`${toBookUrl(bookId)}/exercises/${encodeURIComponent(exerciseId)}/explanations`)
    .then((response) => response.data)

export const getUnitPdf = ({ unitId }: TGetUnitPdfParams) =>
  axiosInstance.get<TGetUnitPdfResponse>(`/units/${unitId}/pdf`).then((response) => response.data)

export const getMedia = ({ mediaId }: TGetMediaParams) =>
  axiosInstance.get<TGetMediaResponse>(`/media/${mediaId}`).then((response) => response.data)
