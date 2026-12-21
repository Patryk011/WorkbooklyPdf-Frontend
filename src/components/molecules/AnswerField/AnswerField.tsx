import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { Icon } from '@/atoms/Icon/Icon'

import { maxAnswerLength } from './AnswerField.consts'
import { answerFieldMessages } from './AnswerField.messages'
import type { IAnswerFieldProps } from './AnswerField.types'

import styles from './AnswerField.module.scss'

export const AnswerField = ({
  id,
  isMultiline = false,
  isReadOnly = false,
  label,
  messages,
  onChange,
  result,
  tone,
  value,
}: IAnswerFieldProps) => {
  const resolvedMessages = { ...answerFieldMessages, ...messages }
  const Control = isMultiline ? 'textarea' : 'input'

  return (
    <div {...toDataAttributes({ multiline: isMultiline, result, tone })} className={styles.answerField}>
      <Control
        aria-label={result ? `${label}, ${resolvedMessages[result]}` : label}
        autoCapitalize="none"
        autoComplete="off"
        className={styles.control}
        id={id}
        maxLength={maxAnswerLength}
        readOnly={isReadOnly}
        spellCheck={false}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {result && <Icon className={styles.icon} name={result === 'correct' ? 'check' : 'x'} size={14} />}
      {tone === 'review' && <Icon className={styles.icon} name="warn" size={14} />}
    </div>
  )
}
