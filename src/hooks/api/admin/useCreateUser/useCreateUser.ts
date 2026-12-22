import { useMutation, useQueryClient } from '@tanstack/react-query'

import { createUser } from '@/api/generated/sdk.gen'
import type { CreateUserRequest } from '@/api/generated/types.gen'

export const useCreateUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (user: CreateUserRequest) => createUser({ body: user }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users'] }),
  })
}
