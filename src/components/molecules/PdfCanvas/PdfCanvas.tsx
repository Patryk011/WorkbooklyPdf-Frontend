import type { CSSProperties } from 'react'
import { useEffect, useRef } from 'react'

import { TextLayer } from 'pdfjs-dist'

import type { IPdfCanvasProps } from './PdfCanvas.types'

import styles from './PdfCanvas.module.scss'

export const PdfCanvas = ({ pdfPage, scale }: IPdfCanvasProps) => {
  const canvas = useRef<HTMLCanvasElement>(null)
  const text = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!canvas.current) {
      return
    }
    const viewport = pdfPage.getViewport({ scale: scale * window.devicePixelRatio })
    canvas.current.width = Math.round(viewport.width)
    canvas.current.height = Math.round(viewport.height)
    const rendering = pdfPage.render({ canvas: canvas.current, viewport })
    // Cancelling rejects the promise, which is expected when the page or zoom changes.
    rendering.promise.catch(() => undefined)
    return () => rendering.cancel()
  }, [pdfPage, scale])

  useEffect(() => {
    const container = text.current
    if (!container) {
      return
    }
    const textLayer = new TextLayer({
      container,
      textContentSource: pdfPage.streamTextContent(),
      viewport: pdfPage.getViewport({ scale }),
    })
    textLayer.render().catch(() => undefined)
    return () => {
      textLayer.cancel()
      container.replaceChildren()
    }
  }, [pdfPage, scale])

  return (
    <>
      <canvas ref={canvas} aria-hidden className={styles.canvas} />
      <div ref={text} className={styles.text} style={{ '--total-scale-factor': scale } as CSSProperties} />
    </>
  )
}
