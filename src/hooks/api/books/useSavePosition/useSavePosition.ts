import { useMutation, useQueryClient } from '@tanstack/react-query'

import { saveBookPosition } from '@/api/books/books.api'
import type { TSaveBookPositionParams } from '@/api/books/books.api.types'

export const useSavePosition = (bookId: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (position: Omit<TSaveBookPositionParams, 'bookId'>) => saveBookPosition({ ...position, bookId }),
    onSuccess: () => queryClient.invalidateQueries({ exact: true, queryKey: ['books'], refetchType: 'none' }),
  })
}
