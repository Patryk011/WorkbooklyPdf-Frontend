import { Typography } from '@/atoms/Typography/Typography'

import { bookCoverVariants } from './BookCover.consts'
import type { IBookCoverProps } from './BookCover.types'

export const BookCover = ({ label, tone }: IBookCoverProps) => (
  <div aria-hidden className={bookCoverVariants({ tone })}>
    <Typography color="inherit" variant="heading2">
      {label}
    </Typography>
  </div>
)
