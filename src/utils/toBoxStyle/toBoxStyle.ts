import type { Box } from '@/api/generated/types.gen'

import { toPercent } from './toBoxStyle.utils'

export const toBoxStyle = ({ h, w, x, y }: Box) => ({
  height: toPercent(h),
  left: toPercent(x),
  top: toPercent(y),
  width: toPercent(w),
})
