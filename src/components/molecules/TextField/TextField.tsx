import { joinClassNames } from '@/utils/joinClassNames/joinClassNames'

import { Typography } from '@/atoms/Typography/Typography'

import type { ITextFieldProps } from './TextField.types'

import styles from './TextField.module.scss'

export const TextField = ({ className, error, label, ...props }: ITextFieldProps) => {
  const errorId = `${props.id}-error`

  return (
    <div className={joinClassNames(styles.textField, className)}>
      <Typography as="label" htmlFor={props.id} variant="smallStrong">
        {label}
      </Typography>
      <Typography
        {...props}
        aria-describedby={error ? errorId : undefined}
        aria-invalid={error ? true : undefined}
        as="input"
        className={styles.input}
      />
      {error && (
        <Typography color="error" id={errorId} role="alert" variant="small">
          {error}
        </Typography>
      )}
    </div>
  )
}
