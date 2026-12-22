import type { QueryClient } from '@tanstack/react-query'
import { createRootRouteWithContext } from '@tanstack/react-router'

import { ErrorPage } from '@/pages/ErrorPage/ErrorPage'
import { NotFoundPage } from '@/pages/NotFoundPage/NotFoundPage'

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  errorComponent: ({ error, reset }) => <ErrorPage error={error} onRetry={reset} />,
  notFoundComponent: NotFoundPage,
})
