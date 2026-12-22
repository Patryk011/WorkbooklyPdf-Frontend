import type { BookConfig } from '@/api/generated/types.gen'

export interface IAddBookFiles {
  config: File | null
  media: ReadonlyArray<File>
  units: ReadonlyArray<File>
}

export type TConfigResult = { config: BookConfig; invalidPath: null } | { config: null; invalidPath: string }

export interface IAddBookDialogProps {
  id: string
  onClose: () => void
}
