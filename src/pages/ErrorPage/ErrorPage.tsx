import { toErrorMessage } from '@/api/toErrorMessage/toErrorMessage'

import { Button } from '@/atoms/Button/Button'
import { Typography } from '@/atoms/Typography/Typography'

import { CenteredLayout } from '@/templates/CenteredLayout/CenteredLayout'

import type { IErrorPageProps } from './ErrorPage.types'

export const ErrorPage = ({ error, onRetry }: IErrorPageProps) => (
  <CenteredLayout>
    <Typography as="h1" variant="heading1">
      Coś poszło nie tak
    </Typography>
    <Typography as="p" color="muted">
      {toErrorMessage(error)}
    </Typography>
    <Button onClick={onRetry}>Spróbuj ponownie</Button>
  </CenteredLayout>
)
