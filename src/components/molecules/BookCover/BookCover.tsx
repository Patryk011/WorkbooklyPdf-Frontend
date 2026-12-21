import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { Typography } from '@/atoms/Typography/Typography'

import type { IBookCoverProps } from './BookCover.types'

import styles from './BookCover.module.scss'

export const BookCover = ({ label, tone }: IBookCoverProps) => (
  <div {...toDataAttributes({ tone })} aria-hidden className={styles.bookCover}>
    <Typography color="inherit" variant="heading2">
      {label}
    </Typography>
  </div>
)
