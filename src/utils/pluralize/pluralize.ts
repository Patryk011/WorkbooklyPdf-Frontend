import { pluralRules } from './pluralize.consts'
import type { IPluralForms } from './pluralize.types'

export const pluralize = (count: number, { few, many, one }: IPluralForms) => {
  const forms: Partial<Record<Intl.LDMLPluralRule, string>> = { few, one }
  return `${count} ${forms[pluralRules.select(count)] ?? many}`
}
