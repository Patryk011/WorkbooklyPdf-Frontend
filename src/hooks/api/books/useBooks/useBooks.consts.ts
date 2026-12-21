import { queryOptions } from '@tanstack/react-query'

import { getBooks } from '@/api/generated/books/books'

export const booksQuery = queryOptions({ queryFn: ({ signal }) => getBooks({ signal }), queryKey: ['books'] })
