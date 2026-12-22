import { useQuery } from '@tanstack/react-query'

import { loadUnitPdf } from '@/api/pdfCache/pdfCache'

export const useUnitPdf = (unitId: string) =>
  useQuery({
    queryFn: ({ signal }) => loadUnitPdf(unitId, signal),
    queryKey: ['unit-pdf', unitId],
    staleTime: Infinity,
  })
