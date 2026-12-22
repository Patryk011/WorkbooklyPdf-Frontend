import { useQuery } from '@tanstack/react-query'

import { getLatestBackup } from '@/api/generated/sdk.gen'

export const useLatestBackup = () =>
  useQuery({ queryFn: ({ signal }) => getLatestBackup({ signal }), queryKey: ['backups', 'latest'] })
