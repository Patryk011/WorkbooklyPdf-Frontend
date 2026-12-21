import { createFileRoute, notFound } from '@tanstack/react-router'

import { TotpPage } from '@/pages/TotpPage/TotpPage'

export const Route = createFileRoute('/_auth/_app/account/totp')({
  beforeLoad: ({ context: { me } }) => {
    if (me.role === 'DEMO') {
      throw notFound()
    }
  },
  component: TotpPage,
})
