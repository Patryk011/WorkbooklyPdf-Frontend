import { useMutation, useQueryClient } from '@tanstack/react-query'

import { login } from '@/api/generated/auth/auth'
import type { LoginRequest } from '@/api/generated/model'
import { meQueryKey } from '@/api/queryClient/queryClient.utils'

export const useLogin = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (credentials: LoginRequest) => login(credentials),
    onSuccess: () => queryClient.removeQueries({ queryKey: meQueryKey }),
  })
}
