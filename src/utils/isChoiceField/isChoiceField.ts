import type { TApiConfigField } from '@/api/api.types'

export const isChoiceField = ({ options, type }: TApiConfigField) =>
  (type === 'choice' || type === 'alternative') && !!options?.length
