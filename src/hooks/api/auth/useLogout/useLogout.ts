import { useMutation } from '@tanstack/react-query'

import { logout } from '@/api/auth/auth.api'
import { clearPdfCache } from '@/api/pdfCache/pdfCache'

export const useLogout = () =>
  useMutation({
    mutationFn: async () => {
      await logout()
      await clearPdfCache()
    },
    onSuccess: () => window.location.assign('/login'),
  })
