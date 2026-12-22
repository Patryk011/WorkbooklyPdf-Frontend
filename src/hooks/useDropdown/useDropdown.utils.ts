import type { ISize } from '@/hooks/useAnchoredPosition/useAnchoredPosition.types'

import { dropdownGap, viewportMargin } from './useDropdown.consts'

export const measureDropdown = (anchor: Pick<DOMRect, 'bottom' | 'right' | 'top'>, panel: ISize, viewport: ISize) => {
  const below = anchor.bottom + dropdownGap
  const above = anchor.top - dropdownGap - panel.height
  const fitsBelow = below + panel.height + viewportMargin <= viewport.height

  return {
    left: Math.max(viewportMargin, Math.min(anchor.right, viewport.width - viewportMargin) - panel.width),
    top: fitsBelow || above < viewportMargin ? below : above,
  }
}
