import type { QueryClient } from '@tanstack/react-query'
import type { ErrorComponentProps } from '@tanstack/react-router'
import { createRootRouteWithContext, useRouter } from '@tanstack/react-router'

import { ErrorPage } from '@/pages/ErrorPage/ErrorPage'
import { NotFoundPage } from '@/pages/NotFoundPage/NotFoundPage'

const RootError = ({ error }: ErrorComponentProps) => {
  const router = useRouter()

  return <ErrorPage error={error} onRetry={() => void router.invalidate()} />
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  errorComponent: RootError,
  notFoundComponent: NotFoundPage,
})
