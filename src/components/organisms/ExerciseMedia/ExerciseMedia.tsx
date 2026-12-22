import { useState } from 'react'

import { formatMessage } from '@/utils/formatMessage/formatMessage'

import { useMediaUrl } from '@/hooks/api/books/useMediaUrl/useMediaUrl'

import { Button } from '@/atoms/Button/Button'

import { AudioPlayer } from '@/molecules/AudioPlayer/AudioPlayer'
import { Notice } from '@/molecules/Notice/Notice'
import { VideoPlayer } from '@/molecules/VideoPlayer/VideoPlayer'

import { exerciseMediaMessages as messages } from './ExerciseMedia.messages'
import type { IExerciseMediaProps } from './ExerciseMedia.types'

export const ExerciseMedia = ({ media, mediaId }: IExerciseMediaProps) => {
  const { data, isError, refetch } = useMediaUrl(mediaId)
  const [hasFailed, setHasFailed] = useState(false)

  const Player = media.type === 'video' ? VideoPlayer : AudioPlayer

  const handleError = () => {
    // The signed link expires while the page is open, so the first thing to try is a new one.
    if (data && Date.parse(data.expiresAt) <= Date.now()) {
      void refetch()
      return
    }
    setHasFailed(true)
  }

  if (isError || hasFailed) {
    return (
      <>
        <Notice tone="error">{formatMessage(messages.error, { label: media.label })}</Notice>
        <Button
          isFullWidth
          variant="secondary"
          onClick={() => void refetch().then(({ isSuccess }) => setHasFailed(!isSuccess))}
        >
          {messages.retry}
        </Button>
      </>
    )
  }
  return (
    <Player
      id={`media-${media.id}`}
      src={data?.url}
      title={formatMessage(messages[media.type], { label: media.label })}
      onError={handleError}
    />
  )
}
