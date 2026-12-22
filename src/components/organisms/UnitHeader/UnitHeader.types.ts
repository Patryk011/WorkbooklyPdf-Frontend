import type { TApiBookConfig, TApiConfigUnit } from '@/api/api.types'

import type { TSaveStatus } from '@/hooks/useAutosave/useAutosave.types'

export interface IUnitHeaderProps {
  bookId: string
  config: TApiBookConfig
  page: number
  saveStatus: TSaveStatus
  unit: TApiConfigUnit
  zoom: number
}
