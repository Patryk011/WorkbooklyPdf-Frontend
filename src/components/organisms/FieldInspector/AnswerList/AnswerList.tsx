import { formatMessage } from '@/utils/formatMessage/formatMessage'

import { BareInput } from '@/atoms/BareInput/BareInput'
import { Button } from '@/atoms/Button/Button'
import { IconButton } from '@/atoms/IconButton/IconButton'
import { Typography } from '@/atoms/Typography/Typography'

import { fieldInspectorMessages as messages } from '@/organisms/FieldInspector/FieldInspector.messages'

import type { IAnswerListProps } from './AnswerList.types'

import styles from './AnswerList.module.scss'

export const AnswerList = ({ answers, onChange }: IAnswerListProps) => {
  // An empty field still shows one row to type the first answer in.
  const rows = answers.length ? answers : ['']

  return (
    <fieldset className={styles.answerList}>
      <Typography as="legend" className={styles.legend} variant="smallStrong">
        {messages.answers}
      </Typography>
      {rows.map((answer, index) => (
        <div key={index} className={styles.row}>
          <BareInput
            aria-label={formatMessage(messages.answer, { number: index + 1 })}
            autoComplete="off"
            id={`field-answer-${index}`}
            spellCheck={false}
            value={answer}
            onChange={({ target }) => onChange(rows.with(index, target.value))}
          />
          <IconButton
            disabled={!answers.length}
            icon="x"
            label={formatMessage(messages.removeAnswer, { number: index + 1 })}
            onClick={() => onChange(rows.toSpliced(index, 1))}
          />
        </div>
      ))}
      <Button className={styles.add} icon="plus" variant="quiet" onClick={() => onChange([...rows, ''])}>
        {messages.addAnswer}
      </Button>
    </fieldset>
  )
}
