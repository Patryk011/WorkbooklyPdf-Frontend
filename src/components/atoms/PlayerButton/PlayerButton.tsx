import { joinClassNames } from '@/utils/joinClassNames/joinClassNames'
import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { Typography } from '@/atoms/Typography/Typography'

import type { IPlayerButtonProps } from './PlayerButton.types'

import styles from './PlayerButton.module.scss'

export const PlayerButton = ({ children, className, isActive = false, label, ...props }: IPlayerButtonProps) => (
  <button
    title={label}
    {...props}
    {...toDataAttributes({ active: isActive })}
    aria-label={label}
    className={joinClassNames(styles.playerButton, className)}
    type="button"
  >
    <Typography color="inherit" variant="smallStrong">
      {children}
    </Typography>
  </button>
)
