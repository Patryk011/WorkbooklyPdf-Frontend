import { createLink } from '@tanstack/react-router'

import { buttonVariants } from '@/atoms/Button/Button.consts'
import { Typography } from '@/atoms/Typography/Typography'

import type { IAnchorProps } from './ButtonLink.types'

const Anchor = ({ children, className, ...props }: IAnchorProps) => (
  <a {...props} className={buttonVariants({ className, variant: 'primary' })}>
    <Typography color="inherit" variant="bodyMedium">
      {children}
    </Typography>
  </a>
)

export const ButtonLink = createLink(Anchor)
