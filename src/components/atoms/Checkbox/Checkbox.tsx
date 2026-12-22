import { cx } from 'class-variance-authority'

import { Icon } from '@/atoms/Icon/Icon'
import { Typography } from '@/atoms/Typography/Typography'

import type { ICheckboxProps } from './Checkbox.types'

import styles from './Checkbox.module.scss'

export const Checkbox = ({ className, label, ...props }: ICheckboxProps) => (
  <label className={cx(styles.checkbox, className)} htmlFor={props.id}>
    <input {...props} className={styles.input} type="checkbox" />
    <span className={styles.box}>
      <Icon className={styles.check} name="check" size={14} />
    </span>
    <Typography>{label}</Typography>
  </label>
)
