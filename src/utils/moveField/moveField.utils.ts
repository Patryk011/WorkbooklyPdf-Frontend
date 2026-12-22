import type { Box } from '@/api/generated/types.gen'

export const moveOptionBox = (box: Box, from: Box, to: Box): Box => ({
  h: (box.h / from.h) * to.h,
  w: (box.w / from.w) * to.w,
  x: to.x + ((box.x - from.x) / from.w) * to.w,
  y: to.y + ((box.y - from.y) / from.h) * to.h,
})
