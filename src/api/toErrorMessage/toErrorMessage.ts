import { formatTime } from '@/utils/formatDate/formatDate'

import type { ProblemCode } from '@/api/generated/model'
import { CApiError } from '@/api/request/request.utils'

const messages: Record<ProblemCode, string> = {
  ACCOUNT_LOCKED: 'Konto jest zablokowane po zbyt wielu próbach. Spróbuj później.',
  FORBIDDEN: 'Nie masz dostępu do tej operacji.',
  INVALID_CODE: 'Kod jest niepoprawny albo już wygasł.',
  INVALID_CREDENTIALS: 'Niepoprawny login lub hasło.',
  NOT_CHECKED: 'Najpierw sprawdź ćwiczenie.',
  NOT_FOUND: 'Nie ma takiego zasobu.',
  TOO_MANY_REQUESTS: 'Za dużo prób. Odczekaj chwilę i spróbuj ponownie.',
  UNAUTHENTICATED: 'Sesja wygasła. Zaloguj się ponownie.',
  USERNAME_TAKEN: 'Ten login jest już zajęty.',
  VALIDATION: 'Dane są niepoprawne. Sprawdź formularz.',
  VERSION_CONFLICT: 'Ktoś zapisał nowszą wersję. Odśwież stronę, żeby ją zobaczyć.',
}

export const toErrorMessage = (error: unknown) => {
  if (!(error instanceof CApiError)) {
    return 'Nie udało się połączyć z serwerem. Sprawdź połączenie i spróbuj ponownie.'
  }

  const { code, lockedUntil } = error.problem
  if (code === 'ACCOUNT_LOCKED' && lockedUntil) {
    return `Konto jest zablokowane do ${formatTime(lockedUntil)}.`
  }
  return code ? messages[code] : 'Serwer zwrócił błąd. Spróbuj ponownie za chwilę.'
}
