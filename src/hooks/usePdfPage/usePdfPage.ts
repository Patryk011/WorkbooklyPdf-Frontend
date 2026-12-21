import { useEffect, useState } from 'react'

import type { PDFDocumentProxy, PDFPageProxy } from 'pdfjs-dist'

export const usePdfPage = (pdfDocument: null | PDFDocumentProxy, pageNumber: number) => {
  const [pdfPage, setPdfPage] = useState<null | PDFPageProxy>(null)

  useEffect(() => {
    if (!pdfDocument || pageNumber > pdfDocument.numPages) {
      return
    }
    const request = new AbortController()
    void pdfDocument.getPage(pageNumber).then(
      (nextPage) => !request.signal.aborted && setPdfPage(nextPage),
      () => undefined,
    )
    return () => {
      request.abort()
      setPdfPage(null)
    }
  }, [pdfDocument, pageNumber])

  return pdfPage
}
