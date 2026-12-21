import { createFileRoute, notFound } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/_app/admin/users')({
  beforeLoad: () => {
    throw notFound()
  },
})
