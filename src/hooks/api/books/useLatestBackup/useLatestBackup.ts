import { useQuery } from '@tanstack/react-query'

import { getLatestBackup } from '@/api/api'

export const useLatestBackup = () => useQuery({ queryFn: () => getLatestBackup(), queryKey: ['backups', 'latest'] })
