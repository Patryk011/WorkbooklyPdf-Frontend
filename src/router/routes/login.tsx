import { createFileRoute, redirect, useRouter } from '@tanstack/react-router'
import { z } from 'zod'

import { isLocalPath } from '@/utils/isLocalPath/isLocalPath'

import { meQuery } from '@/hooks/api/me/useMe/useMe.consts'

import { LoginPage } from '@/pages/LoginPage/LoginPage'

const localPath = z.string().refine(isLocalPath)

const LoginRoute = () => {
  const { redirect: redirectPath = '/books' } = Route.useSearch()
  const router = useRouter()

  return <LoginPage onSignedIn={() => router.history.push(redirectPath)} />
}

export const Route = createFileRoute('/login')({
  beforeLoad: async ({ context }) => {
    if (await context.queryClient.ensureQueryData(meQuery)) {
      throw redirect({ replace: true, to: '/books' })
    }
  },
  component: LoginRoute,
  validateSearch: z.object({ redirect: localPath.optional().catch(undefined) }),
})
