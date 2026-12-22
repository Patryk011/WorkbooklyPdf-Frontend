import { useQuery } from '@tanstack/react-query'

import { setupTotp } from '@/api/generated/sdk.gen'

export const useTotpSetup = () =>
  useQuery({
    gcTime: 0,
    queryFn: ({ signal }) => setupTotp({ signal }),
    queryKey: ['totp-setup'],
    staleTime: Infinity,
  })
