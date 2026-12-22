import type { AnchorHTMLAttributes, Ref } from 'react'

import { createLink } from '@tanstack/react-router'

import { buttonVariants } from '@/atoms/Button/Button.consts'
import { Typography } from '@/atoms/Typography/Typography'

const Anchor = ({
  children,
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { ref?: Ref<HTMLAnchorElement> }) => (
  <a {...props} className={buttonVariants({ className, variant: 'primary' })}>
    <Typography color="inherit" variant="bodyMedium">
      {children}
    </Typography>
  </a>
)

export const ButtonLink = createLink(Anchor)
