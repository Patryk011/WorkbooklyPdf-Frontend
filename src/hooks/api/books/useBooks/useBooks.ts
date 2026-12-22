import { useSuspenseQuery } from '@tanstack/react-query'

import { booksQuery } from './useBooks.consts'

export const useBooks = () => useSuspenseQuery(booksQuery)
