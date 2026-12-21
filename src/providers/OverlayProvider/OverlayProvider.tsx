import { useState } from 'react'

import type { IOverlayProviderProps } from './OverlayProvider.types'

export const OverlayProvider = ({ children, context: Context, layerClassName }: IOverlayProviderProps) => {
  const [layer, setLayer] = useState<HTMLElement | null>(null)
  const [openId, setOpenId] = useState<null | string>(null)

  return (
    <Context value={{ layer, openId, setOpenId }}>
      {children}
      <div ref={setLayer} className={layerClassName} />
    </Context>
  )
}
