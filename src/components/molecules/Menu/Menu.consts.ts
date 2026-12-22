import { cva } from 'class-variance-authority'

import styles from './Menu.module.scss'

export const menuItemVariants = cva(styles.item, {
  variants: {
    isDanger: {
      true: styles.danger,
    },
  },
})
