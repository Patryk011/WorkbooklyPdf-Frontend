export interface IPoint {
  x: number
  y: number
}

export type TCorner = 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight'
export type TDragMode = 'move' | TCorner
