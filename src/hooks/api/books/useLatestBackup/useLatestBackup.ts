import { useQuery } from '@tanstack/react-query'

import { getLatestBackup } from '@/api/books/books.api'

export const useLatestBackup = () => useQuery({ queryFn: () => getLatestBackup(), queryKey: ['backups', 'latest'] })
