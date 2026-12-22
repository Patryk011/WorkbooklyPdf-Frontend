import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'

import { queryClient } from '@/api/queryClient/queryClient'

import { DropdownProvider } from '@/providers/DropdownProvider/DropdownProvider'
import { ModalProvider } from '@/providers/ModalProvider/ModalProvider'

import { router } from '@/router/router'

export const App = () => (
  <QueryClientProvider client={queryClient}>
    <DropdownProvider>
      <ModalProvider>
        <RouterProvider router={router} />
      </ModalProvider>
    </DropdownProvider>
  </QueryClientProvider>
)
