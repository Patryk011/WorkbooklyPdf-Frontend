import type { ConfigField } from '@/api/generated/types.gen'

// Alternatives marked on the page are clicked, the ones without marked options are typed.
export const isChoiceField = ({ options, type }: ConfigField) =>
  (type === 'choice' || type === 'alternative') && !!options?.length
