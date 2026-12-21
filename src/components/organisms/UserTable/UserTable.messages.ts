import type { Role } from '@/api/generated/model'

export const userTableMessages = {
  lastLogin: 'Ostatnie logowanie',
  locked: 'Zablokowane do {time}',
  neverLoggedIn: 'jeszcze nigdy',
  role: 'Rola',
  totp: '2FA',
  totpNotAvailable: 'nie dotyczy',
  totpOff: 'Wyłączone',
  totpOn: 'Włączone',
  username: 'Login',
}

export const roleNames: Record<Role, string> = {
  ADMIN: 'Admin',
  DEMO: 'Demo',
  USER: 'Użytkownik',
}
