import type { TApiBookConfig, TApiConfigUnit } from '@/api/api.types'

export type TEditorTool = 'draw' | 'select'

export interface IEditorHeaderProps {
  bookId: string
  config: TApiBookConfig
  isSaveDisabled: boolean
  latestVersion: number
  page: number
  tool: TEditorTool
  unit: TApiConfigUnit
  version: number
  zoom: number
  onSave: () => void
  onToolChange: (tool: TEditorTool) => void
}
