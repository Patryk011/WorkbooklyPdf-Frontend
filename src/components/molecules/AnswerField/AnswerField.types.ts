export type TAnswerResult = 'correct' | 'wrong'

// Looks used only by the editor.
export type TAnswerTone = 'review' | 'selected'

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
  tone?: TAnswerTone
  onChange: (value: string) => void
}
