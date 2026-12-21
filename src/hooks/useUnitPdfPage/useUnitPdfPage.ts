import { useUnitPdf } from '@/hooks/api/books/useUnitPdf/useUnitPdf'
import { usePdfDocument } from '@/hooks/usePdfDocument/usePdfDocument'
import { usePdfPage } from '@/hooks/usePdfPage/usePdfPage'

export const useUnitPdfPage = (unitId: string, pageInUnit: number) => {
  const { data, isError, refetch } = useUnitPdf(unitId)
  const { error, pdfDocument } = usePdfDocument(data)
  const pdfPage = usePdfPage(pdfDocument, pageInUnit)

  return { isError: isError || !!error, pdfPage, retry: () => void refetch() }
}
