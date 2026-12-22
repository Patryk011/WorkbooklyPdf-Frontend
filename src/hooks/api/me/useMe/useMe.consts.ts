import { queryOptions } from '@tanstack/react-query'

import { getMe } from '@/api/generated/sdk.gen'
import { isUnauthenticated, meQueryKey } from '@/api/queryClient/queryClient.utils'

export const meQuery = queryOptions({
  queryFn: () =>
    getMe().catch((error: unknown) => {
      if (isUnauthenticated(error)) {
        return null
      }
      throw error
    }),
  queryKey: meQueryKey,
  staleTime: Infinity,
})
