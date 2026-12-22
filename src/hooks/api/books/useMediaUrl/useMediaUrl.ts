import { useQuery } from '@tanstack/react-query'

import { getMedia } from '@/api/generated/sdk.gen'

export const useMediaUrl = (mediaId: string) =>
  useQuery({
    queryFn: ({ signal }) => getMedia({ path: { mediaId }, signal }),
    queryKey: ['media', mediaId],
    staleTime: ({ state }) => (state.data ? Date.parse(state.data.expiresAt) - state.dataUpdatedAt : 0),
  })
