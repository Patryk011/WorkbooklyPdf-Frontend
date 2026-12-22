export interface IMediaPlayerMessages {
  messages?: {
    backward?: string
    backwardShort?: string
    forward?: string
    forwardShort?: string
    pause?: string
    play?: string
    rate?: string
    rateShort?: string
    repeatEnd?: string
    repeatOff?: string
    repeatStart?: string
    seek?: string
  }
}

export type TMediaPlayerMessageTexts = Required<NonNullable<IMediaPlayerMessages['messages']>>

export interface IMediaPlayerProps extends IMediaPlayerMessages {
  id: string
  title: string
  src?: string
  onError: () => void
}

export interface IRepeat {
  end: null | number
  start: number
}
