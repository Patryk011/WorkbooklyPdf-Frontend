import { useMutation, useQueryClient } from '@tanstack/react-query'

import { verifyTotp } from '@/api/generated/sdk.gen'
import { meQueryKey } from '@/api/queryClient/queryClient.utils'

export const useVerifyTotp = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (code: string) => verifyTotp({ body: { code } }),
    onSuccess: () => queryClient.removeQueries({ queryKey: meQueryKey }),
  })
}
