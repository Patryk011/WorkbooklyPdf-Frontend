import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { formatTime } from '@/utils/formatTime/formatTime'

import { CApiError } from '@/api/request/request.utils'

import { errorMessages, problemMessages } from './toErrorMessage.messages'

export const toErrorMessage = (error: unknown) => {
  if (!(error instanceof CApiError)) {
    return errorMessages.offline
  }

  const { code, lockedUntil } = error.problem
  if (code === 'ACCOUNT_LOCKED' && lockedUntil) {
    return formatMessage(errorMessages.lockedUntil, { time: formatTime(lockedUntil) })
  }
  return code ? problemMessages[code] : errorMessages.unknown
}
