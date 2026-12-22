import { formatMessage } from '@/utils/formatMessage/formatMessage'

import { BareInput } from '@/atoms/BareInput/BareInput'
import { Button } from '@/atoms/Button/Button'
import { Checkbox } from '@/atoms/Checkbox/Checkbox'
import { IconButton } from '@/atoms/IconButton/IconButton'
import { Typography } from '@/atoms/Typography/Typography'

import { fieldInspectorMessages as messages } from '@/organisms/FieldInspector/FieldInspector.messages'

import type { IOptionListProps } from './OptionList.types'
import { addOption } from './OptionList.utils'

import styles from '@/organisms/FieldInspector/AnswerList/AnswerList.module.scss'

export const OptionList = ({ answers, onChange, options }: IOptionListProps) => (
  <fieldset className={styles.answerList}>
    <Typography as="legend" className={styles.legend} variant="smallStrong">
      {messages.options}
    </Typography>
    {options.map((option, index) => {
      const letter = option.value
      const otherAnswers = answers.filter((answer) => answer !== letter)
      return (
        <div key={letter} className={styles.row}>
          <Checkbox
            aria-label={formatMessage(messages.isCorrect, { letter })}
            checked={answers.includes(letter)}
            id={`field-option-${letter}-correct`}
            label={letter}
            onChange={(event) =>
              onChange({
                answers: event.target.checked ? [...otherAnswers, letter] : otherAnswers,
                options: [...options],
              })
            }
          />
          <BareInput
            aria-label={formatMessage(messages.optionText, { letter })}
            autoComplete="off"
            id={`field-option-${letter}`}
            value={option.text ?? ''}
            onChange={({ target }) =>
              onChange({
                answers: [...answers],
                options: options.with(index, { ...option, text: target.value || undefined }),
              })
            }
          />
          <IconButton
            disabled={options.length <= 2}
            icon="x"
            label={formatMessage(messages.removeOption, { letter })}
            onClick={() => onChange({ answers: otherAnswers, options: options.toSpliced(index, 1) })}
          />
        </div>
      )
    })}
    <Button
      className={styles.add}
      icon="plus"
      variant="quiet"
      onClick={() => onChange({ answers: [...answers], options: addOption(options) })}
    >
      {messages.addOption}
    </Button>
  </fieldset>
)
