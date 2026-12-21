import { createFileRoute, notFound } from '@tanstack/react-router'

import { usersQuery } from '@/hooks/api/admin/useUsers/useUsers.consts'

import { UsersPage } from '@/pages/UsersPage/UsersPage'

export const Route = createFileRoute('/_auth/_app/admin/users')({
  beforeLoad: ({ context: { me } }) => {
    if (me.role !== 'ADMIN') {
      throw notFound()
    }
  },
  component: UsersPage,
  loader: ({ context: { queryClient } }) => queryClient.ensureQueryData(usersQuery),
})
