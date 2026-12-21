import { useSuspenseQuery } from '@tanstack/react-query'

import { bookConfigQuery } from './useBookConfig.consts'

export const useBookConfig = (bookId: string) => useSuspenseQuery(bookConfigQuery(bookId))
