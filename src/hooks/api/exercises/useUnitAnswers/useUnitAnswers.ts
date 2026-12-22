import { useSuspenseQuery } from '@tanstack/react-query'

import { unitAnswersQuery } from './useUnitAnswers.consts'

export const useUnitAnswers = (bookId: string, unitNumber: number) =>
  useSuspenseQuery(unitAnswersQuery(bookId, unitNumber))
