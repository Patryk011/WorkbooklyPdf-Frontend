import { queryOptions } from '@tanstack/react-query'

import { getBooks } from '@/api/api'

export const booksQuery = queryOptions({ queryFn: () => getBooks(), queryKey: ['books'] })
