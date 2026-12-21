import { createFileRoute, notFound } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/books_/$bookId/edit/$unitNumber')({
  beforeLoad: () => {
    throw notFound()
  },
})
