import { isChoiceField } from '@/utils/isChoiceField/isChoiceField'
import { toBoxStyle } from '@/utils/toBoxStyle/toBoxStyle'
import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { useBoxDrag } from '@/hooks/useBoxDrag/useBoxDrag'

import { AnswerField } from '@/molecules/AnswerField/AnswerField'
import { ChoiceField } from '@/molecules/ChoiceField/ChoiceField'

import { corners } from './EditorField.consts'
import type { IEditorFieldProps } from './EditorField.types'

import styles from './EditorField.module.scss'

export const EditorField = ({ field, isSelected, isToReview, label, onMove, onSelect }: IEditorFieldProps) => {
  const { element, toDragProps } = useBoxDrag(field.box, onMove)
  const { onPointerDown, ...moveProps } = toDragProps('move')

  const isChoice = isChoiceField(field)
  const fieldProps = {
    id: `preview-${field.id}`,
    isReadOnly: true,
    label,
    onChange: () => undefined,
    value: field.answers?.[0] ?? '',
  }
  const reviewTone = isToReview ? 'review' : undefined

  return (
    <>
      {isChoice && (
        <div className={styles.choice} inert>
          <ChoiceField {...fieldProps} box={field.box} options={field.options ?? []} />
        </div>
      )}
      <div
        ref={element}
        {...toDataAttributes({ choice: isChoice, selected: isSelected })}
        className={styles.editorField}
        style={toBoxStyle(field.box)}
      >
        {!isChoice && (
          <div className={styles.preview} inert>
            <AnswerField
              {...fieldProps}
              isMultiline={field.type === 'open'}
              tone={isSelected ? 'selected' : reviewTone}
            />
          </div>
        )}
        <button
          {...moveProps}
          aria-label={label}
          aria-pressed={isSelected}
          className={styles.hit}
          type="button"
          onClick={onSelect}
          onPointerDown={(event) => {
            onSelect()
            onPointerDown(event)
          }}
        />
        {isSelected &&
          corners.map((corner) => (
            <span
              key={corner}
              {...toDragProps(corner)}
              {...toDataAttributes({ corner })}
              aria-hidden
              className={styles.handle}
            />
          ))}
      </div>
    </>
  )
}
