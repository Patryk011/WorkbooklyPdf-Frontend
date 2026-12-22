import type { BookConfig, ConfigUnit } from '@/api/generated/types.gen'

export type TEditorTool = 'draw' | 'select'

export interface IEditorHeaderProps {
  bookId: string
  config: BookConfig
  isSaveDisabled: boolean
  latestVersion: number
  page: number
  tool: TEditorTool
  unit: ConfigUnit
  version: number
  zoom: number
  onSave: () => void
  onToolChange: (tool: TEditorTool) => void
}
