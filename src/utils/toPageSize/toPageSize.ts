import type { PDFPageProxy } from 'pdfjs-dist'

import { defaultPageSize } from './toPageSize.consts'

export const toPageSize = (pdfPage: null | PDFPageProxy, zoom: number) => {
  const { height, width } = pdfPage?.getViewport({ scale: 1 }) ?? defaultPageSize
  return { height: Math.round((height * zoom) / 100), width: Math.round((width * zoom) / 100) }
}
