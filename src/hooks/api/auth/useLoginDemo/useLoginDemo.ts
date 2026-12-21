import { useMutation, useQueryClient } from '@tanstack/react-query'

import { loginDemo } from '@/api/generated/auth/auth'
import { meQueryKey } from '@/api/queryClient/queryClient.utils'

export const useLoginDemo = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => loginDemo(),
    onSuccess: () => queryClient.removeQueries({ queryKey: meQueryKey }),
  })
}
