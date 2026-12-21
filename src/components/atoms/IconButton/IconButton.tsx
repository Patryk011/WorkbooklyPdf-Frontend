import { joinClassNames } from '@/utils/joinClassNames/joinClassNames'

import { Icon } from '@/atoms/Icon/Icon'

import type { IIconButtonProps } from './IconButton.types'

import styles from './IconButton.module.scss'

export const IconButton = ({ className, icon, label, type = 'button', ...props }: IIconButtonProps) => (
  <button
    title={label}
    {...props}
    aria-label={label}
    className={joinClassNames(styles.iconButton, className)}
    type={type}
  >
    <Icon name={icon} size={20} />
  </button>
)
