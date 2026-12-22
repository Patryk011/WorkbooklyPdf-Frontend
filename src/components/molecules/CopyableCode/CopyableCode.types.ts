export interface ICopyableCodeMessages {
  messages?: {
    copied?: string
    copy?: string
  }
}

export type TCopyableCodeMessageTexts = Required<NonNullable<ICopyableCodeMessages['messages']>>

export interface ICopyableCodeProps extends ICopyableCodeMessages {
  code: string
  className?: string
  copyText?: string
  isFramed?: boolean
}
