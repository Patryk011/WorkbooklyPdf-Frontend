import type { TApiBox, TApiConfigExercise } from '@/api/api.types'

export interface IEditorSheetProps {
  exercises: ReadonlyArray<TApiConfigExercise>
  isDrawing: boolean
  selectedId: string
  onDraw: (box: TApiBox) => void
  onMove: (exerciseId: string, fieldId: string, box: TApiBox) => void
  onSelect: (fieldId: string) => void
}
