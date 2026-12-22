import type { ConfigField } from '@/api/generated/types.gen'

export const isChoiceField = ({ options, type }: ConfigField) =>
  (type === 'choice' || type === 'alternative') && !!options?.length
