import type { TApiBox, TApiFieldOption } from '@/api/api.types'

import type { IAnswerFieldMessages, TAnswerResult } from '@/molecules/AnswerField/AnswerField.types'

export interface IChoiceFieldProps extends IAnswerFieldMessages {
  box: TApiBox
  id: string
  label: string
  options: ReadonlyArray<TApiFieldOption>
  value: string
  isReadOnly?: boolean
  result?: TAnswerResult
  onChange: (value: string) => void
}
