import { cx } from 'class-variance-authority'

import { Typography } from '@/atoms/Typography/Typography'

import type { ITextAreaFieldProps } from './TextAreaField.types'

import styles from './TextAreaField.module.scss'

export const TextAreaField = ({ className, label, ...props }: ITextAreaFieldProps) => (
  <div className={cx(styles.textAreaField, className)}>
    <Typography as="label" htmlFor={props.id} variant="smallStrong">
      {label}
    </Typography>
    <Typography {...props} as="textarea" className={styles.input} />
  </div>
)
