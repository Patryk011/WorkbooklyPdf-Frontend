import type { User } from '@/api/generated/model'

export interface IUserTableProps {
  users: ReadonlyArray<User>
}
