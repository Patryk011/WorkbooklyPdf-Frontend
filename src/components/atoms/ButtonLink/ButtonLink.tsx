import type { AnchorHTMLAttributes, Ref } from 'react'

import { createLink } from '@tanstack/react-router'

import { joinClassNames } from '@/utils/joinClassNames/joinClassNames'
import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { Typography } from '@/atoms/Typography/Typography'

import styles from '@/atoms/Button/Button.module.scss'

const Anchor = ({
  children,
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { ref?: Ref<HTMLAnchorElement> }) => (
  <a {...props} {...toDataAttributes({ variant: 'primary' })} className={joinClassNames(styles.button, className)}>
    <Typography color="inherit" variant="bodyMedium">
      {children}
    </Typography>
  </a>
)

export const ButtonLink = createLink(Anchor)
