import type { PointerEvent } from 'react'

import type { IPoint } from '@/hooks/useBoxDrag/useBoxDrag.types'

export const toPoint = ({ clientX, clientY, currentTarget }: PointerEvent<HTMLElement>): IPoint => {
  const { height, left, top, width } = currentTarget.getBoundingClientRect()
  return { x: (clientX - left) / width, y: (clientY - top) / height }
}
