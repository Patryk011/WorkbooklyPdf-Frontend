import { queryOptions } from '@tanstack/react-query'

import { getUsers } from '@/api/generated/admin/admin'

export const usersQuery = queryOptions({ queryFn: ({ signal }) => getUsers({ signal }), queryKey: ['users'] })
