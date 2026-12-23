import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { formatTime } from '@/utils/formatTime/formatTime'

import { getApiProblem } from '@/api/axiosInstance/axiosInstance'

import { errorMessages, problemMessages } from './toErrorMessage.messages'

export const toErrorMessage = (error: unknown) => {
  const problem = getApiProblem(error)
  if (!problem) {
    return errorMessages.offline
  }

  const { code, lockedUntil } = problem
  if (code === 'ACCOUNT_LOCKED' && lockedUntil) {
    return formatMessage(errorMessages.lockedUntil, { time: formatTime(lockedUntil) })
  }
  return code ? problemMessages[code] : errorMessages.unknown
}
