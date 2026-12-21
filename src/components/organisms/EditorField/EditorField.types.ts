import type { Box, ConfigField } from '@/api/generated/model'

export interface IEditorFieldProps {
  field: ConfigField
  isSelected: boolean
  isToReview: boolean
  label: string
  onMove: (box: Box) => void
  onSelect: () => void
}
