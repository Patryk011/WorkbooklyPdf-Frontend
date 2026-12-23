import { useMutation, useQueryClient } from '@tanstack/react-query'

import { login } from '@/api/auth/auth.api'
import { meQueryKey } from '@/api/queryClient/queryClient.utils'

export const useLogin = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: login,
    onSuccess: () => queryClient.removeQueries({ queryKey: meQueryKey }),
  })
}
