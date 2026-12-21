import type { Box } from '@/api/generated/model'

export interface IDrawLayerProps {
  onDraw: (box: Box) => void
}
