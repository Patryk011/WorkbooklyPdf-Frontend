import { createFileRoute, Outlet } from '@tanstack/react-router'

import { AppHeader } from '@/organisms/AppHeader/AppHeader'

import { AppLayout } from '@/templates/AppLayout/AppLayout'

export const Route = createFileRoute('/_auth/_app')({
  component: () => (
    <AppLayout header={<AppHeader />}>
      <Outlet />
    </AppLayout>
  ),
})
