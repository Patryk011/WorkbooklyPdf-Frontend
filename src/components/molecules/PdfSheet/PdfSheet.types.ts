import type { ReactNode } from 'react'

import type { PDFPageProxy } from 'pdfjs-dist'

export interface IPdfSheetProps {
  children: ReactNode
  pdfPage: null | PDFPageProxy
  zoom: number
}
