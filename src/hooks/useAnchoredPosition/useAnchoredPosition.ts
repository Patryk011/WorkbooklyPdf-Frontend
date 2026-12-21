import { useEffectEvent, useLayoutEffect, useState } from 'react'

import type { IAnchoredPositionOptions, IPosition } from './useAnchoredPosition.types'

export const useAnchoredPosition = ({ anchor, isOpen, measure, panel }: IAnchoredPositionOptions) => {
  const [position, setPosition] = useState<IPosition | null>(null)

  const update = useEffectEvent(() => {
    if (!anchor.current || !panel.current) {
      return
    }
    setPosition(
      measure(anchor.current.getBoundingClientRect(), panel.current.getBoundingClientRect(), {
        height: window.innerHeight,
        width: window.innerWidth,
      }),
    )
  })

  useLayoutEffect(() => {
    if (!isOpen) {
      return
    }
    const listeners = new AbortController()
    // oxlint-disable-next-line react/set-state-in-effect -- the position comes from a DOM measurement
    update()
    window.addEventListener('scroll', () => update(), { capture: true, passive: true, signal: listeners.signal })
    window.addEventListener('resize', () => update(), { signal: listeners.signal })
    return () => listeners.abort()
  }, [isOpen])

  return position
}
