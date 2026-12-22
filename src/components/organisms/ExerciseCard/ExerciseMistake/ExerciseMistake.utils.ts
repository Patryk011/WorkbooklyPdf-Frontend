import type { ConfigField } from '@/api/generated/types.gen'

export const toAnswerText = ({ options = [] }: ConfigField, value: string) => {
  const text = options.find((option) => option.value === value)?.text
  return text ? `${value}  ${text}` : value
}
