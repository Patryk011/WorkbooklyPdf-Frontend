import { useQuery } from '@tanstack/react-query'

import { setupTotp } from '@/api/generated/sdk.gen'

// A POST read as a query: every opening of the page gets one new secret, which is dropped when the page closes.
export const useTotpSetup = () =>
  useQuery({
    gcTime: 0,
    queryFn: ({ signal }) => setupTotp({ signal }),
    queryKey: ['totp-setup'],
    staleTime: Infinity,
  })
