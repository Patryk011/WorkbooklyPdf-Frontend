import { queryOptions } from '@tanstack/react-query'

import { getBooks } from '@/api/books/books.api'

export const booksQuery = queryOptions({ queryFn: () => getBooks(), queryKey: ['books'] })
