import { useMutation, useQueryClient } from '@tanstack/react-query'

import { verifyTotp } from '@/api/auth/auth.api'
import { meQueryKey } from '@/api/queryClient/queryClient.utils'

export const useVerifyTotp = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: verifyTotp,
    onSuccess: () => queryClient.removeQueries({ queryKey: meQueryKey }),
  })
}
