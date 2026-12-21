import { useMutation, useQueryClient } from '@tanstack/react-query'

import { confirmTotp } from '@/api/generated/me/me'
import { meQueryKey } from '@/api/queryClient/queryClient.utils'

export const useConfirmTotp = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (code: string) => confirmTotp({ code }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: meQueryKey }),
  })
}
