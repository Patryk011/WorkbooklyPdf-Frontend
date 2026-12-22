import { formatMessage } from '@/utils/formatMessage/formatMessage'

import { useMediaPlayer } from '@/hooks/useMediaPlayer/useMediaPlayer'
import { mediaPlayerMessages as messages } from '@/hooks/useMediaPlayer/useMediaPlayer.messages'
import { formatPlayTime, formatRate, toRepeatLabel } from '@/hooks/useMediaPlayer/useMediaPlayer.utils'

import { Icon } from '@/atoms/Icon/Icon'
import { PlayerButton } from '@/atoms/PlayerButton/PlayerButton'
import { SeekBar } from '@/atoms/SeekBar/SeekBar'
import { Typography } from '@/atoms/Typography/Typography'

import type { IMediaPlayerProps } from './AudioPlayer.types'

import styles from './AudioPlayer.module.scss'

export const AudioPlayer = ({ id, onError, src, title }: IMediaPlayerProps) => {
  const player = useMediaPlayer<HTMLAudioElement>()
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
        label={messages.seek}
        range={player.repeat}
        value={player.currentTime}
        valueText={time}
        onChange={player.seekTo}
      />
      <div className={styles.row}>
        <div className={styles.buttons}>
          <PlayerButton className={styles.skip} label={messages.backward} onClick={player.seekBackward}>
            −5 s
          </PlayerButton>
          <PlayerButton
            className={styles.play}
            label={player.isPlaying ? messages.pause : messages.play}
            onClick={player.togglePlay}
          >
            <Icon name={player.isPlaying ? 'pause' : 'play'} />
          </PlayerButton>
          <PlayerButton className={styles.skip} label={messages.forward} onClick={player.seekForward}>
            +5 s
          </PlayerButton>
        </div>
        <div className={styles.buttons}>
          <PlayerButton
            className={styles.rate}
            label={formatMessage(messages.rate, { rate: formatRate(player.rate) })}
            onClick={player.changeRate}
          >
            {formatRate(player.rate)}×
          </PlayerButton>
          <PlayerButton
            className={styles.repeat}
            isActive={!!player.repeat}
            label={toRepeatLabel(player.repeat)}
            onClick={player.changeRepeat}
          >
            <Icon name="repeat" />
          </PlayerButton>
        </div>
      </div>
    </div>
  )
}
