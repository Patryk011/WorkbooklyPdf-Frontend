import type { Box } from '@/api/generated/types.gen'

import type { IPoint } from '@/hooks/useBoxDrag/useBoxDrag.types'

export interface IDrawLayerProps {
  onDraw: (box: Box) => void
}

export interface IDrawnPoints {
  end: IPoint
  start: IPoint
}
