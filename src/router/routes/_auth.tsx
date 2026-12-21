import { createFileRoute, Navigate, Outlet, redirect, useLocation } from '@tanstack/react-router'

import { useMe } from '@/hooks/api/me/useMe/useMe'
import { meQuery } from '@/hooks/api/me/useMe/useMe.consts'

const AuthRoute = () => {
  const { data: me } = useMe()
  const { href } = useLocation()

  if (me === null) {
    return <Navigate replace search={{ redirect: href }} to="/login" />
  }
  return <Outlet />
}

export const Route = createFileRoute('/_auth')({
  beforeLoad: async ({ context, location }) => {
    const me = await context.queryClient.ensureQueryData(meQuery)
    if (!me) {
      throw redirect({ replace: true, search: { redirect: location.href }, to: '/login' })
    }
    if (me.totpSetupRequired && location.pathname !== '/account/totp') {
      throw redirect({ replace: true, to: '/account/totp' })
    }
    return { me }
  },
  component: AuthRoute,
})
