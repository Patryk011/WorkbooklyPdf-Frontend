import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { isChoiceField } from '@/utils/isChoiceField/isChoiceField'
import { toBoxStyle } from '@/utils/toBoxStyle/toBoxStyle'

import { AnswerField } from '@/molecules/AnswerField/AnswerField'
import { ChoiceField } from '@/molecules/ChoiceField/ChoiceField'

import { exerciseSheetMessages as messages } from './ExerciseSheet.messages'
import type { IExerciseSheetProps } from './ExerciseSheet.types'
import { toResult } from './ExerciseSheet.utils'

import styles from './ExerciseSheet.module.scss'

export const ExerciseSheet = ({ answers, checks, exercises, onActivate, onAnswer }: IExerciseSheetProps) =>
  exercises.map((exercise) => {
    const { fields, id, instruction, label } = exercise
    const check = checks.get(id)

    return (
      <div
        key={id}
        aria-label={formatMessage(messages.exercise, { instruction, label })}
        className={styles.exercise}
        role="group"
        onFocus={() => onActivate(id)}
      >
        {fields.map((field, index) => {
          const fieldProps = {
            id: field.id,
            isReadOnly: !!check && field.type !== 'open',
            label: formatMessage(messages.field, { label, number: index + 1 }),
            onChange: (value: string) => onAnswer(id, field.id, value),
            result: toResult(check, field.id),
            value: answers.get(field.id)?.value ?? '',
          } as const

          return isChoiceField(field) ? (
            <ChoiceField key={field.id} {...fieldProps} box={field.box} options={field.options ?? []} />
          ) : (
            <div key={field.id} className={styles.field} style={toBoxStyle(field.box)}>
              <AnswerField {...fieldProps} isMultiline={field.type === 'open'} />
            </div>
          )
        })}
      </div>
    )
  })
