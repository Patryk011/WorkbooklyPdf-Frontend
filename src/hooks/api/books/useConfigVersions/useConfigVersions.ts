import { useQuery } from '@tanstack/react-query'

import { getConfigVersions } from '@/api/generated/sdk.gen'

export const useConfigVersions = (bookId: string) =>
  useQuery({
    queryFn: ({ signal }) => getConfigVersions({ path: { bookId }, signal }),
    queryKey: ['book-config', bookId, 'versions'],
  })
