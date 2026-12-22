import { createFileRoute } from '@tanstack/react-router'

import { booksQuery } from '@/hooks/api/books/useBooks/useBooks.consts'

import { BooksPage } from '@/pages/BooksPage/BooksPage'

export const Route = createFileRoute('/_auth/_app/books')({
  component: BooksPage,
  loader: ({ context }) => context.queryClient.ensureQueryData(booksQuery),
})
