import { useQuery } from '@tanstack/react-query'

import { meQuery } from './useMe.consts'

export const useMe = () => useQuery(meQuery)
