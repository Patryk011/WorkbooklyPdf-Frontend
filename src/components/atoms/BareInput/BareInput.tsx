import { joinClassNames } from '@/utils/joinClassNames/joinClassNames'

import { Typography } from '@/atoms/Typography/Typography'

import type { IBareInputProps } from './BareInput.types'

import styles from './BareInput.module.scss'

// An input without a frame, for rows that draw their own.
export const BareInput = ({ className, ...props }: IBareInputProps) => (
  <Typography {...props} as="input" className={joinClassNames(styles.bareInput, className)} />
)
