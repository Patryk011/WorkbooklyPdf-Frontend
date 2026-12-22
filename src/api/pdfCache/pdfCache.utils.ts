import { cacheName } from './pdfCache.consts'

export const openCache = async () => ('caches' in window ? caches.open(cacheName) : null)
