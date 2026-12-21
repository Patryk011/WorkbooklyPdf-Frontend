import { useMutation } from '@tanstack/react-query'

import { logout } from '@/api/generated/auth/auth'
import { clearPdfCache } from '@/api/pdfCache/pdfCache'

export const useLogout = () =>
  useMutation({
    mutationFn: async () => {
      await logout()
      await clearPdfCache()
    },
    // A full page load drops everything the signed-in user had in memory.
    onSuccess: () => window.location.assign('/login'),
  })
