import { queryOptions } from '@tanstack/react-query'

import { getMe } from '@/api/me/me.api'
import { meQueryKey } from '@/api/queryClient/queryClient.utils'

export const meQuery = queryOptions({
  queryFn: () => getMe(),
  queryKey: meQueryKey,
  staleTime: Infinity,
})
