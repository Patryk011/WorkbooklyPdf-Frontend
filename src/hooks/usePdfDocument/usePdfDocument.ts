import { useEffect, useState } from 'react'

import type { PDFDocumentProxy } from 'pdfjs-dist'
import { getDocument } from 'pdfjs-dist'

import { pdfAssetUrls } from './usePdfDocument.consts'

export const usePdfDocument = (data: ArrayBuffer | undefined) => {
  const [pdfDocument, setPdfDocument] = useState<null | PDFDocumentProxy>(null)
  const [error, setError] = useState<unknown>(null)

  useEffect(() => {
    if (!data) {
      return
    }
    // pdf.js moves the buffer to its worker, so it gets a copy and the query keeps the original.
    const loading = getDocument({ ...pdfAssetUrls, data: data.slice(0) })
    loading.promise.then(setPdfDocument, (reason: unknown) => !loading.destroyed && setError(reason))
    return () => {
      setPdfDocument(null)
      void loading.destroy()
    }
  }, [data])

  return { error, pdfDocument }
}
