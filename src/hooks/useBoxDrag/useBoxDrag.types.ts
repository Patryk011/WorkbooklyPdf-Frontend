import type { TApiBox } from '@/api/api.types'

export interface IPoint {
  x: number
  y: number
}

export type TCorner = 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight'
export type TDragMode = 'move' | TCorner

export interface IDrag {
  box: TApiBox
  mode: TDragMode
  pageHeight: number
  pageWidth: number
  start: IPoint
}
