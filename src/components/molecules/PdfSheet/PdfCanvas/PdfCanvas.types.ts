import type { PDFPageProxy } from 'pdfjs-dist'

export interface IPdfCanvasProps {
  pdfPage: PDFPageProxy
  scale: number
}
