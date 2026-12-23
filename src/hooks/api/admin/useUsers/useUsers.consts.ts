import { queryOptions } from '@tanstack/react-query'

import { getUsers } from '@/api/users/users.api'

export const usersQuery = queryOptions({ queryFn: () => getUsers(), queryKey: ['users'] })
