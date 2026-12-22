import { useSuspenseQuery } from '@tanstack/react-query'

import { fullBookConfigQuery } from './useFullBookConfig.consts'

export const useFullBookConfig = (bookId: string, version?: number) =>
  useSuspenseQuery(fullBookConfigQuery(bookId, version))
