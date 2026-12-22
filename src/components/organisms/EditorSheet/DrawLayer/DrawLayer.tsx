import type { PointerEvent } from 'react'
import { useState } from 'react'

import { toBoxStyle } from '@/utils/toBoxStyle/toBoxStyle'

import { minBoxSize } from '@/hooks/useBoxDrag/useBoxDrag.consts'
import type { IPoint } from '@/hooks/useBoxDrag/useBoxDrag.types'
import { toBoxBetween } from '@/hooks/useBoxDrag/useBoxDrag.utils'

import type { IDrawLayerProps } from './DrawLayer.types'

import styles from './DrawLayer.module.scss'

const toPoint = ({ clientX, clientY, currentTarget }: PointerEvent<HTMLElement>): IPoint => {
  const { height, left, top, width } = currentTarget.getBoundingClientRect()
  return { x: (clientX - left) / width, y: (clientY - top) / height }
}

export const DrawLayer = ({ onDraw }: IDrawLayerProps) => {
  const [points, setPoints] = useState<null | { end: IPoint; start: IPoint }>(null)
  const box = points && toBoxBetween(points.start, points.end)

  return (
    <div
      className={styles.drawLayer}
      onLostPointerCapture={() => setPoints(null)}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        const point = toPoint(event)
        setPoints({ end: point, start: point })
      }}
      onPointerMove={(event) => points && setPoints({ ...points, end: toPoint(event) })}
      onPointerUp={() => {
        if (box && box.w >= minBoxSize && box.h >= minBoxSize) {
          onDraw(box)
        }
      }}
    >
      {box && <span className={styles.box} style={toBoxStyle(box)} />}
    </div>
  )
}
