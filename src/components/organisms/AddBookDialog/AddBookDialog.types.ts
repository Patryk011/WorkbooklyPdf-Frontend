import type { TApiBookConfig } from '@/api/api.types'

export interface IAddBookFiles {
  config: File | null
  media: ReadonlyArray<File>
  units: ReadonlyArray<File>
}

export type TConfigResult = { config: null; invalidPath: string } | { config: TApiBookConfig; invalidPath: null }

export interface IAddBookDialogProps {
  id: string
  onClose: () => void
}
