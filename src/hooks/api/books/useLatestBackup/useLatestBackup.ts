import { useQuery } from '@tanstack/react-query'

import { getLatestBackup } from '@/api/generated/books/books'

export const useLatestBackup = () =>
  useQuery({ queryFn: ({ signal }) => getLatestBackup({ signal }), queryKey: ['backups', 'latest'] })
