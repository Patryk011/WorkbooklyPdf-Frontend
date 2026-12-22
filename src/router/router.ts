import { createRouter } from '@tanstack/react-router'

import { queryClient } from '@/api/queryClient/queryClient'

import { routeTree } from './routeTree.gen'

export const router = createRouter({
  basepath: import.meta.env.BASE_URL,
  context: { queryClient },
  defaultPreload: 'intent',
  routeTree,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
