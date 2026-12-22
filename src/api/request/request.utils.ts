import type { TProblem } from './request.types'

export class CApiError extends Error {
  readonly problem: TProblem

  constructor(problem: TProblem) {
    super(problem.detail ?? problem.title ?? `HTTP ${problem.status}`)
    this.name = 'CApiError'
    this.problem = problem
  }
}

export const readCookie = (cookies: string, name: string) =>
  cookies
    .split('; ')
    .find((cookie) => cookie.startsWith(`${name}=`))
    ?.slice(name.length + 1)

export const csrfToken = () => decodeURIComponent(readCookie(document.cookie, 'XSRF-TOKEN') ?? '')

export const toApiError = (status: number, body: string) => {
  try {
    return new CApiError({ ...(JSON.parse(body) as TProblem), status })
  } catch {
    return new CApiError({ status })
  }
}
