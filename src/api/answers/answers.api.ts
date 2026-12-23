import { axiosInstance } from '@/api/axiosInstance/axiosInstance'
import { toBookUrl } from '@/api/toBookUrl/toBookUrl'

import type {
  TCheckExerciseParams,
  TCheckExerciseResponse,
  TExportAnswersParams,
  TExportAnswersResponse,
  TGetAnswersParams,
  TGetAnswersResponse,
  TGetExplanationsParams,
  TGetExplanationsResponse,
  TImportAnswersParams,
  TSaveAnswersParams,
  TSaveAnswersResponse,
} from './answers.api.types'

export const getAnswers = ({ bookId, ...params }: TGetAnswersParams) =>
  axiosInstance.get<TGetAnswersResponse>(`${toBookUrl(bookId)}/answers`, { params }).then((response) => response.data)

export const saveAnswers = ({ bookId, ...params }: TSaveAnswersParams) =>
  axiosInstance
    .put<TSaveAnswersResponse>(`${toBookUrl(bookId)}/answers`, params, {
      adapter: 'fetch',
      fetchOptions: { keepalive: true },
    })
    .then((response) => response.data)

export const exportAnswers = ({ bookId }: TExportAnswersParams) =>
  axiosInstance.get<TExportAnswersResponse>(`${toBookUrl(bookId)}/export`).then((response) => response.data)

export const importAnswers = ({ bookId, ...params }: TImportAnswersParams) =>
  axiosInstance.post(`${toBookUrl(bookId)}/import`, params).then(() => undefined)

export const checkExercise = ({ bookId, exerciseId }: TCheckExerciseParams) =>
  axiosInstance
    .post<TCheckExerciseResponse>(`${toBookUrl(bookId)}/exercises/${encodeURIComponent(exerciseId)}/check`)
    .then((response) => response.data)

export const getExplanations = ({ bookId, exerciseId }: TGetExplanationsParams) =>
  axiosInstance
    .get<TGetExplanationsResponse>(`${toBookUrl(bookId)}/exercises/${encodeURIComponent(exerciseId)}/explanations`)
    .then((response) => response.data)
