import { useRef, useState } from 'react'

import { seekStep } from './useMediaPlayer.consts'
import type { IRepeat } from './useMediaPlayer.types'
import { nextRate, nextRepeat } from './useMediaPlayer.utils'

export const useMediaPlayer = <TMedia extends HTMLMediaElement>() => {
  const media = useRef<TMedia>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [rate, setRate] = useState(1)
  const [repeat, setRepeat] = useState<IRepeat | null>(null)

  const seekTo = (time: number) => {
    const element = media.current
    if (element) {
      element.currentTime = Math.min(Math.max(time, 0), duration)
      setCurrentTime(element.currentTime)
    }
  }

  const togglePlay = () => {
    const element = media.current
    if (element?.paused) {
      void element.play().catch(() => setIsPlaying(false))
      return
    }
    element?.pause()
  }

  const changeRate = () => {
    const element = media.current
    const newRate = nextRate(rate)
    setRate(newRate)
    if (element) {
      element.playbackRate = newRate
    }
  }

  const changeRepeat = () => {
    const newRepeat = nextRepeat(repeat, currentTime)
    setRepeat(newRepeat)
    if (newRepeat?.end) {
      seekTo(newRepeat.start)
    }
  }

  const syncTime = () => {
    const element = media.current
    if (!element) {
      return
    }
    if (repeat?.end && element.currentTime >= repeat.end) {
      element.currentTime = repeat.start
    }
    setCurrentTime(element.currentTime)
  }

  return {
    changeRate,
    changeRepeat,
    currentTime,
    duration,
    isPlaying,
    mediaProps: {
      onDurationChange: () => setDuration(media.current?.duration ?? 0),
      onLoadedMetadata: () => {
        // A new source starts from zero at normal speed, for example after its link expired.
        if (media.current) {
          media.current.currentTime = currentTime
          media.current.playbackRate = rate
        }
      },
      onPause: () => setIsPlaying(false),
      onPlay: () => setIsPlaying(true),
      onTimeUpdate: syncTime,
      ref: media,
    },
    rate,
    repeat,
    seekBackward: () => seekTo(currentTime - seekStep),
    seekForward: () => seekTo(currentTime + seekStep),
    seekTo,
    togglePlay,
  }
}
