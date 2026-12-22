import type { Context, Dispatch, ReactNode, SetStateAction } from 'react'

export interface IOverlayContext {
  layer: HTMLElement | null
  openId: null | string
  setOpenId: Dispatch<SetStateAction<null | string>>
}

export type TOverlayContext = Context<IOverlayContext | null>

export interface IOverlayProviderProps {
  children: ReactNode
  context: TOverlayContext
  layerClassName?: string
}
