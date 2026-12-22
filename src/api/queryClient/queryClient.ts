import { QueryClient } from '@tanstack/react-query'

import { shouldRetry } from './queryClient.utils'

export const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false, retry: shouldRetry, staleTime: 30_000 } },
})
