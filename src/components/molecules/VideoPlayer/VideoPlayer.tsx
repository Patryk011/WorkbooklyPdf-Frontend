import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { useMediaPlayer } from '@/hooks/useMediaPlayer/useMediaPlayer'
import { mediaPlayerMessages } from '@/hooks/useMediaPlayer/useMediaPlayer.messages'
import type { IMediaPlayerProps } from '@/hooks/useMediaPlayer/useMediaPlayer.types'
import { formatPlayTime, formatRate, toRepeatLabel } from '@/hooks/useMediaPlayer/useMediaPlayer.utils'

import { Icon } from '@/atoms/Icon/Icon'
import { PlayerButton } from '@/atoms/PlayerButton/PlayerButton'
import { SeekBar } from '@/atoms/SeekBar/SeekBar'
import { Typography } from '@/atoms/Typography/Typography'

import styles from './VideoPlayer.module.scss'

export const VideoPlayer = ({ id, messages, onError, src, title }: IMediaPlayerProps) => {
  const player = useMediaPlayer<HTMLVideoElement>()
  const resolvedMessages = { ...mediaPlayerMessages, ...messages }
  const rate = formatRate(player.rate)
  const time = `${formatPlayTime(player.currentTime)} / ${formatPlayTime(player.duration)}`

  return (
    <>
      <div aria-label={title} className={styles.videoPlayer} role="group">
        <div {...toDataAttributes({ playing: player.isPlaying })} className={styles.frame}>
          <video
            {...player.mediaProps}
            className={styles.video}
            playsInline
            preload="metadata"
            src={src}
            onClick={player.togglePlay}
            onError={onError}
          />
          <PlayerButton
            className={styles.play}
            label={player.isPlaying ? resolvedMessages.pause : resolvedMessages.play}
            onClick={player.togglePlay}
          >
            <Icon name={player.isPlaying ? 'pause' : 'play'} size={24} />
          </PlayerButton>
        </div>
        <SeekBar
          duration={player.duration}
          id={`${id}-seek`}
          label={resolvedMessages.seek}
          range={player.repeat}
          tone="dark"
          value={player.currentTime}
          valueText={time}
          onChange={player.seekTo}
        />
        <div className={styles.controls}>
          <div className={styles.buttons}>
            <PlayerButton className={styles.button} label={resolvedMessages.backward} onClick={player.seekBackward}>
              {resolvedMessages.backwardShort}
            </PlayerButton>
            <PlayerButton className={styles.button} label={resolvedMessages.forward} onClick={player.seekForward}>
              {resolvedMessages.forwardShort}
            </PlayerButton>
            <Typography color="inherit" variant="small">
              {time}
            </Typography>
          </div>
          <div className={styles.buttons}>
            <PlayerButton
              className={styles.button}
              label={formatMessage(resolvedMessages.rate, { rate })}
              onClick={player.changeRate}
            >
              {formatMessage(resolvedMessages.rateShort, { rate })}
            </PlayerButton>
            <PlayerButton
              className={styles.button}
              isActive={!!player.repeat}
              label={toRepeatLabel(player.repeat, resolvedMessages)}
              onClick={player.changeRepeat}
            >
              <Icon name="repeat" />
            </PlayerButton>
          </div>
        </div>
      </div>
      <Typography color="muted" variant="small">
        {title}
      </Typography>
    </>
  )
}
