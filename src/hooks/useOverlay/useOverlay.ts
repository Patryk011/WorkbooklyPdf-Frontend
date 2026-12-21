import { useEffect } from 'react'

import { useOverlayLayer } from '@/hooks/useOverlayLayer/useOverlayLayer'

import type { TOverlayContext } from '@/providers/OverlayProvider/OverlayProvider.types'

export const useOverlay = (context: TOverlayContext, id: string, providerName: string) => {
  const { layer, openId, setOpenId } = useOverlayLayer(context, providerName)

  const close = () => setOpenId((current) => (current === id ? null : current))
  const open = () => setOpenId(id)

  useEffect(() => () => setOpenId((current) => (current === id ? null : current)), [id, setOpenId])

  return { close, isOpen: openId === id, layer, open }
}
