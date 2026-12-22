import type { Box } from '@/api/generated/types.gen'

const toPercent = (fraction: number) => `${fraction * 100}%`

export const toBoxStyle = ({ h, w, x, y }: Box) => ({
  height: toPercent(h),
  left: toPercent(x),
  top: toPercent(y),
  width: toPercent(w),
})
