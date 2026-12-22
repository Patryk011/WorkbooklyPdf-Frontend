import type { Box } from '@/api/generated/types.gen'

export interface IPoint {
  x: number
  y: number
}

export type TCorner = 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight'
export type TDragMode = 'move' | TCorner

export interface IDrag {
  box: Box
  mode: TDragMode
  pageHeight: number
  pageWidth: number
  start: IPoint
}
