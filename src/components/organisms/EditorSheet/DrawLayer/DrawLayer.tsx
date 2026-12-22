import { useState } from 'react'

import { toBoxStyle } from '@/utils/toBoxStyle/toBoxStyle'

import { minBoxSize } from '@/hooks/useBoxDrag/useBoxDrag.consts'
import { toBoxBetween } from '@/hooks/useBoxDrag/useBoxDrag.utils'

import type { IDrawLayerProps, IDrawnPoints } from './DrawLayer.types'
import { toPoint } from './DrawLayer.utils'

import styles from './DrawLayer.module.scss'

export const DrawLayer = ({ onDraw }: IDrawLayerProps) => {
  const [points, setPoints] = useState<IDrawnPoints | null>(null)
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
