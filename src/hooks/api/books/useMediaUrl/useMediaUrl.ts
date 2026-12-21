import { useQuery } from '@tanstack/react-query'

import { getMedia } from '@/api/generated/books/books'

export const useMediaUrl = (mediaId: string) =>
  useQuery({
    queryFn: ({ signal }) => getMedia(mediaId, { signal }),
    queryKey: ['media', mediaId],
    staleTime: ({ state }) => (state.data ? Date.parse(state.data.expiresAt) - state.dataUpdatedAt : 0),
  })
