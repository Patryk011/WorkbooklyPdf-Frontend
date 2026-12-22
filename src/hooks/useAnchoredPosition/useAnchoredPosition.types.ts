import type { RefObject } from 'react'

export interface IPosition {
  left: number
  top: number
}

export interface ISize {
  height: number
  width: number
}

export type TMeasure = (anchor: DOMRect, panel: ISize, viewport: ISize) => IPosition

export interface IAnchoredPositionOptions {
  anchor: RefObject<HTMLElement | null>
  isOpen: boolean
  measure: TMeasure
  panel: RefObject<HTMLElement | null>
}
