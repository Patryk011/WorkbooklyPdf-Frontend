import { useMutation, useQueryClient } from '@tanstack/react-query'

import { confirmTotp } from '@/api/me/me.api'
import { meQueryKey } from '@/api/queryClient/queryClient.utils'

export const useConfirmTotp = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: confirmTotp,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: meQueryKey }),
  })
}
