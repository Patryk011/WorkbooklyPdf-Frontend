import { useSuspenseQuery } from '@tanstack/react-query'

import { usersQuery } from './useUsers.consts'

export const useUsers = () => useSuspenseQuery(usersQuery)
