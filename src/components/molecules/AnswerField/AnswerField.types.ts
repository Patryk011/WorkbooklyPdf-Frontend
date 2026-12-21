export type TAnswerResult = 'correct' | 'wrong'

export interface IAnswerFieldMessages {
  messages?: {
    correct?: string
    wrong?: string
  }
}

export type TAnswerFieldMessageTexts = Required<NonNullable<IAnswerFieldMessages['messages']>>

export interface IAnswerFieldProps extends IAnswerFieldMessages {
  id: string
  label: string
  value: string
  isMultiline?: boolean
  isReadOnly?: boolean
  result?: TAnswerResult
  onChange: (value: string) => void
}
