import { queryOptions } from '@tanstack/react-query'

import { getBooks } from '@/api/generated/sdk.gen'

export const booksQuery = queryOptions({ queryFn: ({ signal }) => getBooks({ signal }), queryKey: ['books'] })
