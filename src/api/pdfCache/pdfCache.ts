import { getUnitPdf } from '@/api/generated/sdk.gen'

const cacheName = 'unit-pdf'

// The Cache API exists only on HTTPS and localhost.
const openCache = async () => ('caches' in window ? caches.open(cacheName) : null)

export const loadUnitPdf = async (unitId: string, signal: AbortSignal) => {
  const cache = await openCache()
  const cacheKey = `/unit-pdf/${unitId}`
  const cached = await cache?.match(cacheKey)
  if (cached) {
    return cached.arrayBuffer()
  }

  const { url } = await getUnitPdf({ path: { unitId }, signal })
  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`PDF request failed with ${response.status}`)
  }
  await cache?.put(cacheKey, response.clone()).catch(() => undefined)
  return response.arrayBuffer()
}

export const clearPdfCache = async () => {
  if ('caches' in window) {
    await caches.delete(cacheName)
  }
}
