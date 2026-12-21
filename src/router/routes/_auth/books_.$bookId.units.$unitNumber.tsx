import { createFileRoute, notFound, retainSearchParams } from '@tanstack/react-router'
import { z } from 'zod'

import { toDefaultZoom } from '@/utils/toDefaultZoom/toDefaultZoom'

import { bookConfigQuery } from '@/hooks/api/books/useBookConfig/useBookConfig.consts'
import { unitAnswersQuery } from '@/hooks/api/exercises/useUnitAnswers/useUnitAnswers.consts'

import { maxZoom, minZoom } from '@/molecules/ZoomControl/ZoomControl.consts'

import { UnitPage } from '@/pages/UnitPage/UnitPage'

const UnitRoute = () => {
  const { bookId, unitNumber } = Route.useParams()
  const { page, zoom = toDefaultZoom(window.innerWidth) } = Route.useSearch()

  return (
    <UnitPage key={`${bookId}/${unitNumber}`} bookId={bookId} page={page} unitNumber={Number(unitNumber)} zoom={zoom} />
  )
}

export const Route = createFileRoute('/_auth/books_/$bookId/units/$unitNumber')({
  component: UnitRoute,
  loader: async ({ context: { queryClient }, params: { bookId, unitNumber } }) => {
    const { config } = await queryClient.ensureQueryData(bookConfigQuery(bookId))
    if (!config.units.some(({ number }) => String(number) === unitNumber)) {
      throw notFound()
    }
    await queryClient.ensureQueryData(unitAnswersQuery(bookId, Number(unitNumber)))
  },
  search: { middlewares: [retainSearchParams(['zoom'])] },
  validateSearch: z.object({
    page: z.int().min(1).optional().catch(undefined),
    zoom: z.int().min(minZoom).max(maxZoom).optional().catch(undefined),
  }),
})
