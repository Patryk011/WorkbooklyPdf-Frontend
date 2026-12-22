import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'

import { isUnauthenticated, meQueryKey, shouldRetry } from './queryClient.utils'

const handleError = (error: unknown) => {
  if (isUnauthenticated(error)) {
    queryClient.setQueryData(meQueryKey, null)
  }
}

export const queryClient: QueryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false, retry: shouldRetry, staleTime: 30_000 } },
  mutationCache: new MutationCache({ onError: handleError }),
  queryCache: new QueryCache({ onError: handleError }),
})
