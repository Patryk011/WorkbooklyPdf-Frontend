import { use } from 'react'

import type { TOverlayContext } from '@/providers/OverlayProvider/OverlayProvider.types'

export const useOverlayLayer = (context: TOverlayContext, providerName: string) => {
  const overlay = use(context)
  if (!overlay) {
    throw new Error(`Missing ${providerName}`)
  }
  return overlay
}
