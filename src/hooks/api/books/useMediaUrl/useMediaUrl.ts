import { useQuery } from '@tanstack/react-query'

import { getMedia } from '@/api/media/media.api'

export const useMediaUrl = (mediaId: string) =>
  useQuery({
    queryFn: () => getMedia({ mediaId }),
    queryKey: ['media', mediaId],
    staleTime: ({ state }) => (state.data ? Date.parse(state.data.expiresAt) - state.dataUpdatedAt : 0),
  })
