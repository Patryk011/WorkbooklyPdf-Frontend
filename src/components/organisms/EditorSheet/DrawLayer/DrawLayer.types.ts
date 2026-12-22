import type { Box } from '@/api/generated/types.gen'

export interface IDrawLayerProps {
  onDraw: (box: Box) => void
}
