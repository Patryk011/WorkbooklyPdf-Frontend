import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { Typography } from '@/atoms/Typography/Typography'

import { codeLength } from './CodeInput.consts'
import type { ICodeInputProps } from './CodeInput.types'

import styles from './CodeInput.module.scss'

export const CodeInput = ({ error, id, isLabelVisible = false, label, onChange, value }: ICodeInputProps) => {
  const errorId = `${id}-error`

  return (
    <div className={styles.codeInput}>
      {isLabelVisible && (
        <Typography as="label" htmlFor={id} variant="heading3">
          {label}
        </Typography>
      )}
      <div className={styles.control}>
        <input
          aria-describedby={error ? errorId : undefined}
          aria-invalid={error ? true : undefined}
          aria-label={isLabelVisible ? undefined : label}
          autoComplete="one-time-code"
          autoFocus
          className={styles.input}
          id={id}
          inputMode="numeric"
          minLength={codeLength}
          required
          value={value}
          onChange={(event) => onChange(event.target.value.replace(/\D/g, '').slice(0, codeLength))}
        />
        {Array.from({ length: codeLength }, (_, index) => (
          <Typography
            key={index}
            aria-hidden
            {...toDataAttributes({ active: index === value.length })}
            className={styles.digit}
            variant="codeDigit"
          >
            {value[index]}
          </Typography>
        ))}
      </div>
      {error && (
        <Typography color="error" id={errorId} role="alert" variant="small">
          {error}
        </Typography>
      )}
    </div>
  )
}
