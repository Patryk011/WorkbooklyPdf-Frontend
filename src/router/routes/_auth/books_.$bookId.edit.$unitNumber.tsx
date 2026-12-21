import { createFileRoute, notFound, retainSearchParams } from '@tanstack/react-router'
import { z } from 'zod'

import { toDefaultZoom } from '@/utils/toDefaultZoom/toDefaultZoom'

import { useFullBookConfig } from '@/hooks/api/books/useFullBookConfig/useFullBookConfig'
import { fullBookConfigQuery } from '@/hooks/api/books/useFullBookConfig/useFullBookConfig.consts'

import { maxZoom, minZoom } from '@/molecules/ZoomControl/ZoomControl.consts'

import { EditorPage } from '@/pages/EditorPage/EditorPage'

const EditorRoute = () => {
  const { bookId, unitNumber } = Route.useParams()
  const { page, version, zoom = toDefaultZoom(window.innerWidth) } = Route.useSearch()
  const { data: book } = useFullBookConfig(bookId, version)

  return (
    // Another version starts a new draft.
    <EditorPage
      key={`${bookId}/${book.version}`}
      bookId={bookId}
      page={page}
      unitNumber={Number(unitNumber)}
      version={version}
      zoom={zoom}
    />
  )
}

export const Route = createFileRoute('/_auth/books_/$bookId/edit/$unitNumber')({
  // The router infers the types of each option from the ones above it.
  validateSearch: z.object({
    page: z.int().min(1).optional().catch(undefined),
    version: z.int().min(1).optional().catch(undefined),
    zoom: z.int().min(minZoom).max(maxZoom).optional().catch(undefined),
  }),

  loaderDeps: ({ search }) => ({ version: search.version }),
  search: { middlewares: [retainSearchParams(['zoom'])] },

  beforeLoad: ({ context: { me } }) => {
    if (me.role === 'DEMO') {
      throw notFound()
    }
  },
  component: EditorRoute,
  loader: async ({ context: { queryClient }, deps: { version }, params: { bookId, unitNumber } }) => {
    const { config } = await queryClient.ensureQueryData(fullBookConfigQuery(bookId, version))
    if (!config.units.some(({ number }) => String(number) === unitNumber)) {
      throw notFound()
    }
  },
})
