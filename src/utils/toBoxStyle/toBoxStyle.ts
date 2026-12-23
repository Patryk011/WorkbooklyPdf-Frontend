import type { TApiBox } from '@/api/api.types'

import { toPercent } from './toBoxStyle.utils'

export const toBoxStyle = ({ h, w, x, y }: TApiBox) => ({
  height: toPercent(h),
  left: toPercent(x),
  top: toPercent(y),
  width: toPercent(w),
})
