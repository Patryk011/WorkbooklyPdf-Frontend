import type { TApiBox } from '@/api/api.types'

import type { IPoint } from '@/hooks/useBoxDrag/useBoxDrag.types'

export interface IDrawLayerProps {
  onDraw: (box: TApiBox) => void
}

export interface IDrawnPoints {
  end: IPoint
  start: IPoint
}
