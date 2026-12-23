import { queryOptions } from '@tanstack/react-query'

import { getUsers } from '@/api/api'

export const usersQuery = queryOptions({ queryFn: () => getUsers(), queryKey: ['users'] })
