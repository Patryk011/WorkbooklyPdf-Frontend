import type { Box, ConfigField } from '@/api/generated/types.gen'

export interface IEditorFieldProps {
  field: ConfigField
  isSelected: boolean
  isToReview: boolean
  label: string
  onMove: (box: Box) => void
  onSelect: () => void
}
