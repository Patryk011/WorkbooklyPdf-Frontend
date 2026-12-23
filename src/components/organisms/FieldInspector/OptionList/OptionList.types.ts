import type { TApiConfigField, TApiFieldOption } from '@/api/api.types'

export interface IOptionListProps {
  answers: ReadonlyArray<string>
  options: ReadonlyArray<TApiFieldOption>
  onChange: (changes: Pick<TApiConfigField, 'answers' | 'options'>) => void
}
