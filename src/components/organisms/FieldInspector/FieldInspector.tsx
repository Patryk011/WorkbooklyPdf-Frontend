import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { isChoiceField } from '@/utils/isChoiceField/isChoiceField'
import { isToReview } from '@/utils/isToReview/isToReview'
import { moveField } from '@/utils/moveField/moveField'
import { updateExercise } from '@/utils/updateExercise/updateExercise'
import { updateField } from '@/utils/updateField/updateField'

import type { TApiBox, TApiFieldType } from '@/api/api.types'

import { fitBox } from '@/hooks/useBoxDrag/useBoxDrag.utils'

import { Button } from '@/atoms/Button/Button'
import { Checkbox } from '@/atoms/Checkbox/Checkbox'
import { Typography } from '@/atoms/Typography/Typography'

import { CompactField } from '@/molecules/CompactField/CompactField'
import { SelectField } from '@/molecules/SelectField/SelectField'
import { TextAreaField } from '@/molecules/TextAreaField/TextAreaField'

import { AnswerList } from './AnswerList/AnswerList'
import { fieldTypeNames, fieldInspectorMessages as messages } from './FieldInspector.messages'
import type { IFieldInspectorProps } from './FieldInspector.types'
import { changeFieldType, removeField } from './FieldInspector.utils'
import { OptionList } from './OptionList/OptionList'

import styles from './FieldInspector.module.scss'

export const FieldInspector = ({ config, exercise, field, onChange }: IFieldInspectorProps) => {
  const isOpen = field.type === 'open'

  const change = (changes: Partial<typeof field>) =>
    onChange(updateField(config, exercise.id, field.id, (current) => ({ ...current, ...changes })))

  const changeBox = (changes: Partial<TApiBox>) =>
    onChange(
      updateField(config, exercise.id, field.id, (current) =>
        moveField(current, fitBox({ ...current.box, ...changes })),
      ),
    )

  const changeReview = (needsReview: boolean) =>
    onChange(
      updateExercise(
        updateField(config, exercise.id, field.id, ({ explanationNeedsReview, ...current }) => ({
          ...current,
          needsReview,
          ...(needsReview && { explanationNeedsReview }),
        })),
        exercise.id,
        ({ explanationNeedsReview, ...current }) => ({
          ...current,
          ...((needsReview || !isOpen) && { explanationNeedsReview }),
        }),
      ),
    )

  const changeExplanation = (explanation: string) =>
    isOpen
      ? onChange(updateExercise(config, exercise.id, (current) => ({ ...current, explanation })))
      : change({ explanation })

  const positions = [
    { key: 'x', label: messages.left, prefix: messages.leftPrefix },
    { key: 'y', label: messages.top, prefix: messages.topPrefix },
    { key: 'w', label: messages.width, prefix: messages.widthPrefix },
    { key: 'h', label: messages.height, prefix: messages.heightPrefix },
  ] as const

  return (
    <div className={styles.fieldInspector}>
      <div>
        <Typography as="h2" variant="heading2">
          {formatMessage(messages.title, { number: `${exercise.label}.${exercise.fields.indexOf(field) + 1}` })}
        </Typography>
        <Typography as="p" color="muted" variant="monospace">
          {field.id}
        </Typography>
      </div>

      <SelectField
        id="field-type"
        label={messages.type}
        options={Object.entries(fieldTypeNames).map(([value, label]) => ({ label, value }))}
        value={field.type}
        onChange={(event) =>
          onChange(
            updateField(config, exercise.id, field.id, (current) =>
              changeFieldType(current, event.target.value as TApiFieldType),
            ),
          )
        }
      />

      {isChoiceField(field) && (
        <OptionList answers={field.answers ?? []} options={field.options ?? []} onChange={change} />
      )}
      {!isChoiceField(field) && !isOpen && (
        <AnswerList answers={field.answers ?? []} onChange={(answers) => change({ answers })} />
      )}

      <div className={styles.checks}>
        {!isChoiceField(field) && !isOpen && (
          <Checkbox
            checked={!!field.caseSensitive}
            id="field-case-sensitive"
            label={messages.caseSensitive}
            onChange={(event) => change({ caseSensitive: event.target.checked })}
          />
        )}
        <Checkbox
          checked={isToReview(exercise, field)}
          id="field-needs-review"
          label={messages.needsReview}
          onChange={(event) => changeReview(event.target.checked)}
        />
      </div>

      <div className={styles.section}>
        <Typography as="h3" variant="smallStrong">
          {messages.position}
        </Typography>
        <div className={styles.position}>
          {positions.map(({ key, label, prefix }) => (
            <CompactField
              key={key}
              id={`field-${key}`}
              label={label}
              prefix={prefix}
              value={field.box[key]}
              onChange={(value) => changeBox({ [key]: value })}
            />
          ))}
        </div>
      </div>

      <TextAreaField
        id="field-explanation"
        label={messages.explanation}
        value={(isOpen ? exercise.explanation : field.explanation) ?? ''}
        onChange={(event) => changeExplanation(event.target.value)}
      />

      <Button
        icon="trash"
        isFullWidth
        variant="secondary"
        onClick={() => onChange(removeField(config, exercise.id, field.id))}
      >
        {messages.remove}
      </Button>
    </div>
  )
}
