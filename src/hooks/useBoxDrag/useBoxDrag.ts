import type { PointerEvent } from 'react'
import { useRef } from 'react'

import type { Box } from '@/api/generated/types.gen'

import type { IPoint, TDragMode } from './useBoxDrag.types'
import { dragBox } from './useBoxDrag.utils'

interface IDrag {
  box: Box
  mode: TDragMode
  pageHeight: number
  pageWidth: number
  start: IPoint
}

export const useBoxDrag = (box: Box, onChange: (box: Box) => void) => {
  const element = useRef<HTMLDivElement>(null)
  const drag = useRef<IDrag>(null)

  const startDrag = (event: PointerEvent<HTMLElement>, mode: TDragMode) => {
    const page = element.current?.offsetParent?.getBoundingClientRect()
    if (!page || event.button !== 0) {
      return
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      box,
      mode,
      pageHeight: page.height,
      pageWidth: page.width,
      start: { x: event.clientX, y: event.clientY },
    }
  }

  const moveDrag = (event: PointerEvent<HTMLElement>) => {
    if (!drag.current) {
      return
    }
    const { mode, pageHeight, pageWidth, start } = drag.current
    const delta = { x: (event.clientX - start.x) / pageWidth, y: (event.clientY - start.y) / pageHeight }
    if (delta.x || delta.y) {
      onChange(dragBox(drag.current.box, mode, delta))
    }
  }

  const endDrag = () => {
    drag.current = null
  }

  return {
    element,
    toDragProps: (mode: TDragMode) => ({
      onLostPointerCapture: endDrag,
      onPointerDown: (event: PointerEvent<HTMLElement>) => startDrag(event, mode),
      onPointerMove: moveDrag,
      onPointerUp: endDrag,
    }),
  }
}
