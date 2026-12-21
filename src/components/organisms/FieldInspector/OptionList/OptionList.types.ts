import type { ConfigField, FieldOption } from '@/api/generated/model'

export interface IOptionListProps {
  answers: ReadonlyArray<string>
  options: ReadonlyArray<FieldOption>
  onChange: (changes: Pick<ConfigField, 'answers' | 'options'>) => void
}
