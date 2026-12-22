import { IconButton } from '@/atoms/IconButton/IconButton'
import { Typography } from '@/atoms/Typography/Typography'

import { maxZoom, minZoom, zoomStep } from './ZoomControl.consts'
import { zoomControlMessages } from './ZoomControl.messages'
import type { IZoomControlProps } from './ZoomControl.types'

export const ZoomControl = ({ messages, onChange, zoom }: IZoomControlProps) => {
  const resolvedMessages = { ...zoomControlMessages, ...messages }

  return (
    <>
      <IconButton
        disabled={zoom <= minZoom}
        icon="minus"
        label={resolvedMessages.zoomOut}
        onClick={() => onChange(zoom - zoomStep)}
      />
      <Typography aria-live="polite" variant="bodyMedium">
        {zoom}%
      </Typography>
      <IconButton
        disabled={zoom >= maxZoom}
        icon="plus"
        label={resolvedMessages.zoomIn}
        onClick={() => onChange(zoom + zoomStep)}
      />
    </>
  )
}
