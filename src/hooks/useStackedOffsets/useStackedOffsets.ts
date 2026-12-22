import { useLayoutEffect, useRef, useState } from 'react'

import { stackOffsets } from './useStackedOffsets.utils'

const gap = 16

// Places each child of the container at its wanted top, or right under the previous child when they would overlap.
export const useStackedOffsets = (tops: ReadonlyArray<number>) => {
  const container = useRef<HTMLDivElement>(null)
  const [heights, setHeights] = useState<ReadonlyArray<number>>([])

  useLayoutEffect(() => {
    const children = [...(container.current?.children ?? [])] as Array<HTMLElement>
    const observer = new ResizeObserver(() => setHeights(children.map(({ offsetHeight }) => offsetHeight)))
    children.forEach((child) => observer.observe(child))
    return () => observer.disconnect()
  }, [tops.length])

  return { container, offsets: stackOffsets(tops, heights, gap) }
}
