import { toBoxStyle } from '@/utils/toBoxStyle/toBoxStyle'

import { Typography } from '@/atoms/Typography/Typography'

import { answerFieldMessages } from '@/molecules/AnswerField/AnswerField.messages'

import { optionVariants } from './ChoiceField.consts'
import type { IChoiceFieldProps } from './ChoiceField.types'
import { toOptionBox } from './ChoiceField.utils'

import styles from './ChoiceField.module.scss'

export const ChoiceField = ({
  box,
  id,
  isReadOnly = false,
  label,
  messages,
  onChange,
  options,
  result,
  value,
}: IChoiceFieldProps) => {
  const resolvedMessages = { ...answerFieldMessages, ...messages }

  return (
    <div
      aria-label={result ? `${label}, ${resolvedMessages[result]}` : label}
      className={styles.choiceField}
      role="radiogroup"
    >
      {options.map((option, index) => {
        const isChosen = option.value === value
        return (
          <label
            key={option.value}
            style={toBoxStyle(toOptionBox(box, options, index))}
            className={optionVariants({
              isChosen,
              isReadOnly,
              isTinted: !option.text,
              result: isChosen ? result : undefined,
            })}
          >
            <input
              aria-label={[option.value, option.text].filter(Boolean).join(', ')}
              checked={isChosen}
              className={styles.input}
              disabled={isReadOnly}
              id={`${id}-${option.value}`}
              name={id}
              type="radio"
              value={option.value}
              onChange={() => onChange(option.value)}
            />
            {isChosen && option.text && (
              <>
                <Typography className={styles.letter} color="inherit" variant="smallStrong">
                  {option.value}
                </Typography>
                <Typography color="inherit" variant="pdfTextBold">
                  {option.text}
                </Typography>
              </>
            )}
          </label>
        )
      })}
    </div>
  )
}
