import { Typography } from '@/atoms/Typography/Typography'

import { booksPageMessages } from './BooksPage.messages'

export const BooksPage = () => (
  <Typography as="h1" variant="heading1">
    {booksPageMessages.title}
  </Typography>
)
