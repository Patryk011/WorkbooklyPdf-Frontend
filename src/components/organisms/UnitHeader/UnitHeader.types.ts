import type { BookConfig, ConfigUnit } from '@/api/generated/types.gen'

import type { TSaveStatus } from '@/hooks/useAutosave/useAutosave.types'

export interface IUnitHeaderProps {
  bookId: string
  config: BookConfig
  page: number
  saveStatus: TSaveStatus
  unit: ConfigUnit
  zoom: number
}
