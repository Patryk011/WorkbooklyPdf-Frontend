import { Typography } from '@/atoms/Typography/Typography'

import { CenteredLayout } from '@/templates/CenteredLayout/CenteredLayout'

export const NotFoundPage = () => (
  <CenteredLayout>
    <Typography as="h1" variant="heading1">
      Nie ma takiej strony
    </Typography>
    <Typography as="p" color="muted">
      Adres jest niepoprawny albo strona została usunięta.
    </Typography>
  </CenteredLayout>
)
