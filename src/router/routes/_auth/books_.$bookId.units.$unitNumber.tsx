import { createFileRoute, notFound } from '@tanstack/react-router'
import { z } from 'zod'

export const Route = createFileRoute('/_auth/books_/$bookId/units/$unitNumber')({
  beforeLoad: () => {
    throw notFound()
  },
  validateSearch: z.object({ page: z.int().min(1).optional().catch(undefined) }),
})
