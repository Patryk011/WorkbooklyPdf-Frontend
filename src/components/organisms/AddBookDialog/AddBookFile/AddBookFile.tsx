import { Icon } from '@/atoms/Icon/Icon'
import { IconButton } from '@/atoms/IconButton/IconButton'
import { Tag } from '@/atoms/Tag/Tag'
import { Typography } from '@/atoms/Typography/Typography'

import type { IAddBookFileProps } from './AddBookFile.types'

import styles from './AddBookFile.module.scss'

export const AddBookFile = ({ hint, icon, isLocked, name, onRemove, removeLabel, tag, tone }: IAddBookFileProps) => (
  <li className={styles.file}>
    <Icon className={styles.icon} name={icon} size={20} />
    <div className={styles.text}>
      <Typography variant="bodyMedium">{name}</Typography>
      <Typography color="muted" variant="small">
        {hint}
      </Typography>
    </div>
    <Tag tone={tone}>{tag}</Tag>
    <IconButton disabled={isLocked} icon="x" label={removeLabel} onClick={onRemove} />
  </li>
)
