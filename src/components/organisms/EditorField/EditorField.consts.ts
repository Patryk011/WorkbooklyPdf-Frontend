import { cva } from 'class-variance-authority'

import styles from './EditorField.module.scss'

export const corners = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'] as const

export const handleVariants = cva(styles.handle, {
  variants: {
    corner: {
      bottomLeft: styles.bottomLeft,
      bottomRight: styles.bottomRight,
      topLeft: styles.topLeft,
      topRight: styles.topRight,
    },
  },
})
