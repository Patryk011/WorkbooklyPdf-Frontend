import type { Box, FieldOption } from '@/api/generated/types.gen'

import type { IAnswerFieldMessages, TAnswerResult } from '@/molecules/AnswerField/AnswerField.types'

export interface IChoiceFieldProps extends IAnswerFieldMessages {
  box: Box
  id: string
  label: string
  options: ReadonlyArray<FieldOption>
  value: string
  isReadOnly?: boolean
  result?: TAnswerResult
  onChange: (value: string) => void
}
