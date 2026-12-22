import { useMutation } from '@tanstack/react-query'

import { logout } from '@/api/generated/sdk.gen'
import { clearPdfCache } from '@/api/pdfCache/pdfCache'

export const useLogout = () =>
  useMutation({
    mutationFn: async () => {
      await logout()
      await clearPdfCache()
    },
    onSuccess: () => window.location.assign('/login'),
  })
