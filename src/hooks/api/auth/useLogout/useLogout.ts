import { useMutation } from '@tanstack/react-query'

import { logout } from '@/api/generated/auth/auth'

export const useLogout = () =>
  useMutation({
    mutationFn: () => logout(),
    // A full page load drops everything the signed-in user had in memory.
    onSuccess: () => window.location.assign('/login'),
  })
