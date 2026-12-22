import type { Box } from '@/api/generated/types.gen'

import { minBoxSize } from './useBoxDrag.consts'
import type { IPoint, TDragMode } from './useBoxDrag.types'

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

export const fitBox = ({ h, w, x, y }: Box): Box => {
  const width = clamp(w, minBoxSize, 1)
  const height = clamp(h, minBoxSize, 1)
  return { h: height, w: width, x: clamp(x, 0, 1 - width), y: clamp(y, 0, 1 - height) }
}

export const toBoxBetween = (first: IPoint, second: IPoint): Box => {
  const xs = [first.x, second.x].map((x) => clamp(x, 0, 1))
  const ys = [first.y, second.y].map((y) => clamp(y, 0, 1))
  const [x, y] = [Math.min(...xs), Math.min(...ys)]
  return { h: Math.max(...ys) - y, w: Math.max(...xs) - x, x, y }
}

export const dragBox = (box: Box, mode: TDragMode, delta: IPoint): Box => {
  if (mode === 'move') {
    return fitBox({ ...box, x: box.x + delta.x, y: box.y + delta.y })
  }
  const isLeft = mode === 'topLeft' || mode === 'bottomLeft'
  const isTop = mode === 'topLeft' || mode === 'topRight'
  const fixed = { x: isLeft ? box.x + box.w : box.x, y: isTop ? box.y + box.h : box.y }
  const dragged = { x: (isLeft ? box.x : box.x + box.w) + delta.x, y: (isTop ? box.y : box.y + box.h) + delta.y }
  return fitBox(toBoxBetween(fixed, dragged))
}
