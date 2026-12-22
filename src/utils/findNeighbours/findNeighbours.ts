import type { ConfigUnit } from '@/api/generated/types.gen'

import { toPages } from './findNeighbours.utils'

export const findNeighbours = (units: ReadonlyArray<ConfigUnit>, unitNumber: number, page: number) => {
  const pages = units.flatMap(toPages)
  const index = pages.findIndex((position) => position.unitNumber === unitNumber && position.page === page)
  return { next: pages[index + 1], previous: pages[index - 1] }
}
