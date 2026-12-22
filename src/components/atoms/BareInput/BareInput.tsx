import { cx } from 'class-variance-authority'

import { Typography } from '@/atoms/Typography/Typography'

import type { IBareInputProps } from './BareInput.types'

import styles from './BareInput.module.scss'

export const BareInput = ({ className, ...props }: IBareInputProps) => (
  <Typography {...props} as="input" className={cx(styles.bareInput, className)} />
)
