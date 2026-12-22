import { formatMessage } from '@/utils/formatMessage/formatMessage'

import { useMediaPlayer } from '@/hooks/useMediaPlayer/useMediaPlayer'
import { mediaPlayerMessages } from '@/hooks/useMediaPlayer/useMediaPlayer.messages'
import type { IMediaPlayerProps } from '@/hooks/useMediaPlayer/useMediaPlayer.types'
import { formatPlayTime, formatRate, toRepeatLabel } from '@/hooks/useMediaPlayer/useMediaPlayer.utils'

import { Icon } from '@/atoms/Icon/Icon'
import { PlayerButton } from '@/atoms/PlayerButton/PlayerButton'
import { SeekBar } from '@/atoms/SeekBar/SeekBar'
import { Typography } from '@/atoms/Typography/Typography'

import styles from './AudioPlayer.module.scss'

export const AudioPlayer = ({ id, messages, onError, src, title }: IMediaPlayerProps) => {
  const player = useMediaPlayer<HTMLAudioElement>()
  const resolvedMessages = { ...mediaPlayerMessages, ...messages }
  const rate = formatRate(player.rate)
  const time = `${formatPlayTime(player.currentTime)} / ${formatPlayTime(player.duration)}`

  return (
    <div aria-label={title} className={styles.audioPlayer} role="group">
      <audio {...player.mediaProps} preload="metadata" src={src} onError={onError} />
      <div className={styles.row}>
        <div className={styles.title}>
          <Icon className={styles.icon} name="audio" />
          <Typography variant="smallStrong">{title}</Typography>
        </div>
        <Typography color="muted" variant="small">
          {time}
        </Typography>
      </div>
      <SeekBar
        duration={player.duration}
        id={`${id}-seek`}
        label={resolvedMessages.seek}
        range={player.repeat}
        value={player.currentTime}
        valueText={time}
        onChange={player.seekTo}
      />
      <div className={styles.row}>
        <div className={styles.buttons}>
          <PlayerButton className={styles.skip} label={resolvedMessages.backward} onClick={player.seekBackward}>
            {resolvedMessages.backwardShort}
          </PlayerButton>
          <PlayerButton
            className={styles.play}
            label={player.isPlaying ? resolvedMessages.pause : resolvedMessages.play}
            onClick={player.togglePlay}
          >
            <Icon name={player.isPlaying ? 'pause' : 'play'} />
          </PlayerButton>
          <PlayerButton className={styles.skip} label={resolvedMessages.forward} onClick={player.seekForward}>
            {resolvedMessages.forwardShort}
          </PlayerButton>
        </div>
        <div className={styles.buttons}>
          <PlayerButton
            className={styles.rate}
            label={formatMessage(resolvedMessages.rate, { rate })}
            onClick={player.changeRate}
          >
            {formatMessage(resolvedMessages.rateShort, { rate })}
          </PlayerButton>
          <PlayerButton
            className={styles.repeat}
            isActive={!!player.repeat}
            label={toRepeatLabel(player.repeat, resolvedMessages)}
            onClick={player.changeRepeat}
          >
            <Icon name="repeat" />
          </PlayerButton>
        </div>
      </div>
    </div>
  )
}
