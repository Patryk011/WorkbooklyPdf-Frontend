import { Typography } from '@/atoms/Typography/Typography'

import { CenteredLayout } from '@/templates/CenteredLayout/CenteredLayout'

import { notFoundPageMessages } from './NotFoundPage.messages'

export const NotFoundPage = () => (
  <CenteredLayout>
    <Typography as="h1" variant="heading1">
      {notFoundPageMessages.title}
    </Typography>
    <Typography as="p" color="muted">
      {notFoundPageMessages.hint}
    </Typography>
  </CenteredLayout>
)
