import type { TApiBox } from '@/api/api.types'

export const moveOptionBox = (box: TApiBox, from: TApiBox, to: TApiBox): TApiBox => ({
  h: (box.h / from.h) * to.h,
  w: (box.w / from.w) * to.w,
  x: to.x + ((box.x - from.x) / from.w) * to.w,
  y: to.y + ((box.y - from.y) / from.h) * to.h,
})
