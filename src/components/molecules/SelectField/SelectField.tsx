import { joinClassNames } from '@/utils/joinClassNames/joinClassNames'

import { Icon } from '@/atoms/Icon/Icon'
import { Typography } from '@/atoms/Typography/Typography'

import type { ISelectFieldProps } from './SelectField.types'

import styles from './SelectField.module.scss'

export const SelectField = ({ className, label, options, ...props }: ISelectFieldProps) => (
  <div className={joinClassNames(styles.selectField, className)}>
    <Typography as="label" htmlFor={props.id} variant="smallStrong">
      {label}
    </Typography>
    <div className={styles.control}>
      <Typography {...props} as="select" className={styles.select}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Typography>
      <Icon className={styles.arrow} name="down" size={16} />
    </div>
  </div>
)
