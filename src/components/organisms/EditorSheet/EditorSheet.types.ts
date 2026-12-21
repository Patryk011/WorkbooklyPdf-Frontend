import type { Box, ConfigExercise } from '@/api/generated/model'

export interface IEditorSheetProps {
  exercises: ReadonlyArray<ConfigExercise>
  isDrawing: boolean
  selectedId: string
  onDraw: (box: Box) => void
  onMove: (exerciseId: string, fieldId: string, box: Box) => void
  onSelect: (fieldId: string) => void
}
