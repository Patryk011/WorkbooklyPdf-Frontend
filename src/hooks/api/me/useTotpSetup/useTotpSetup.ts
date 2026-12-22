import { useQuery } from '@tanstack/react-query'

import { setupTotp } from '@/api/api'

export const useTotpSetup = () =>
  useQuery({
    gcTime: 0,
    queryFn: () => setupTotp(),
    queryKey: ['totp-setup'],
    staleTime: Infinity,
  })
