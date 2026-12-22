import { useLayoutEffect, useRef, useState } from 'react'

import { stackGap } from './useStackedOffsets.consts'
import { stackOffsets } from './useStackedOffsets.utils'

export const useStackedOffsets = (tops: ReadonlyArray<number>) => {
  const container = useRef<HTMLDivElement>(null)
  const [heights, setHeights] = useState<ReadonlyArray<number>>([])

  useLayoutEffect(() => {
    const children = [...(container.current?.children ?? [])] as Array<HTMLElement>
    const observer = new ResizeObserver(() => setHeights(children.map(({ offsetHeight }) => offsetHeight)))
    children.forEach((child) => observer.observe(child))
    return () => observer.disconnect()
  }, [tops.length])

  return { container, offsets: stackOffsets(tops, heights, stackGap) }
}
