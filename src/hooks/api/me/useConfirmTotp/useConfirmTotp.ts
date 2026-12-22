import { useMutation, useQueryClient } from '@tanstack/react-query'

import { confirmTotp } from '@/api/generated/sdk.gen'
import { meQueryKey } from '@/api/queryClient/queryClient.utils'

export const useConfirmTotp = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (code: string) => confirmTotp({ body: { code } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: meQueryKey }),
  })
}
