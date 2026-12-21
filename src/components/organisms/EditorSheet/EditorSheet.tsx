import { isToReview } from '@/utils/fieldReview/fieldReview'
import { formatMessage } from '@/utils/formatMessage/formatMessage'

import { EditorField } from '@/organisms/EditorField/EditorField'

import { DrawLayer } from './DrawLayer/DrawLayer'
import { editorSheetMessages as messages } from './EditorSheet.messages'
import type { IEditorSheetProps } from './EditorSheet.types'

export const EditorSheet = ({ exercises, isDrawing, onDraw, onMove, onSelect, selectedId }: IEditorSheetProps) => (
  <>
    {exercises.flatMap((exercise) =>
      exercise.fields.map((field, index) => (
        <EditorField
          key={field.id}
          field={field}
          isSelected={field.id === selectedId}
          isToReview={isToReview(exercise, field)}
          label={formatMessage(messages.field, { number: `${exercise.label}.${index + 1}` })}
          onMove={(box) => onMove(exercise.id, field.id, box)}
          onSelect={() => onSelect(field.id)}
        />
      )),
    )}
    {isDrawing && <DrawLayer onDraw={onDraw} />}
  </>
)
