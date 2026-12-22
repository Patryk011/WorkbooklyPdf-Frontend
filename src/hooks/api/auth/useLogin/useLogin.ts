import { useMutation, useQueryClient } from '@tanstack/react-query'

import { login } from '@/api/generated/sdk.gen'
import type { LoginRequest } from '@/api/generated/types.gen'
import { meQueryKey } from '@/api/queryClient/queryClient.utils'

export const useLogin = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (credentials: LoginRequest) => login({ body: credentials }),
    onSuccess: () => queryClient.removeQueries({ queryKey: meQueryKey }),
  })
}
