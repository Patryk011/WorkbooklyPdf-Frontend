import type { CreateClientConfig } from '@/api/generated/client.gen'

import { readCookie, toApiError } from './request.utils'

export const csrfHeader = 'X-XSRF-TOKEN'

export const csrfToken = () => decodeURIComponent(readCookie(document.cookie, 'XSRF-TOKEN') ?? '')

const apiFetch: typeof fetch = async (input, init) => {
  const request = new Request(input, init)
  if (request.method !== 'GET') {
    request.headers.set(csrfHeader, csrfToken())
  }

  const response = await fetch(request)
  if (!response.ok) {
    throw toApiError(response.status, await response.text())
  }
  return response
}

// The generated client calls this once, when it is created.
export const createClientConfig: CreateClientConfig = (config) => ({ ...config, fetch: apiFetch })
