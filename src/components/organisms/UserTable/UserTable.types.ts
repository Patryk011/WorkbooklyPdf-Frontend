import type { User } from '@/api/generated/types.gen'

export interface IUserTableProps {
  users: ReadonlyArray<User>
}
