import type { Role } from '@/api/generated/types.gen'

export const roleNames: Record<Role, string> = {
  ADMIN: 'Admin',
  DEMO: 'Demo',
  USER: 'Użytkownik',
}
