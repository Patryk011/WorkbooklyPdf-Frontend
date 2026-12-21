import type { ISize } from '@/hooks/useAnchoredPosition/useAnchoredPosition.types'

import { dropdownGap } from './useDropdown.consts'

export const measureDropdown = (anchor: Pick<DOMRect, 'bottom' | 'right' | 'top'>, panel: ISize, viewport: ISize) => {
  const below = anchor.bottom + dropdownGap
  const above = anchor.top - dropdownGap - panel.height
  const fitsBelow = below + panel.height + dropdownGap <= viewport.height

  return {
    left: Math.max(dropdownGap, Math.min(anchor.right, viewport.width - dropdownGap) - panel.width),
    top: fitsBelow || above < dropdownGap ? below : above,
  }
}
