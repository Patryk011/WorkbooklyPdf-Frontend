import type { TApiConfigField } from '@/api/api.types'

export const toAnswerText = ({ options = [] }: TApiConfigField, value: string) => {
  const text = options.find((option) => option.value === value)?.text
  return text ? `${value}  ${text}` : value
}
