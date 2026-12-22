import { readCookie, toApiError } from './request.utils'

export const csrfHeader = 'X-XSRF-TOKEN'

export const csrfToken = () => decodeURIComponent(readCookie(document.cookie, 'XSRF-TOKEN') ?? '')

export const request = async <TResponse>(url: string, init: RequestInit = {}): Promise<TResponse> => {
  const headers = new Headers(init.headers)
  if (init.method && init.method !== 'GET') {
    headers.set(csrfHeader, csrfToken())
  }

  const response = await fetch(url, { ...init, headers })
  const body = await response.text()
  if (!response.ok) {
    throw toApiError(response.status, body)
  }
  return (body ? JSON.parse(body) : undefined) as TResponse
}
