import { createFileRoute, notFound } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/_app/account/totp')({
  beforeLoad: () => {
    throw notFound()
  },
})
