import type { TApiBox, TApiConfigField } from '@/api/api.types'

export interface IEditorFieldProps {
  field: TApiConfigField
  isSelected: boolean
  isToReview: boolean
  label: string
  onMove: (box: TApiBox) => void
  onSelect: () => void
}
