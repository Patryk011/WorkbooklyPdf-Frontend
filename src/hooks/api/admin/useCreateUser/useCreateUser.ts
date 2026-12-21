import { useMutation, useQueryClient } from '@tanstack/react-query'

import { createUser } from '@/api/generated/admin/admin'
import type { CreateUserRequest } from '@/api/generated/model'

export const useCreateUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (user: CreateUserRequest) => createUser(user),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users'] }),
  })
}
