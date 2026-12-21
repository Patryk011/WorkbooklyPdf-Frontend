import type { ConfigField } from '@/api/generated/model'

export const toAnswerText = ({ options = [] }: ConfigField, value: string) => {
  const text = options.find((option) => option.value === value)?.text
  return text ? `${value}  ${text}` : value
}
