import type { IPluralForms } from './pluralize.types'

const rules = new Intl.PluralRules('pl')

export const pluralize = (count: number, { few, many, one }: IPluralForms) => {
  const forms: Partial<Record<Intl.LDMLPluralRule, string>> = { few, one }
  return `${count} ${forms[rules.select(count)] ?? many}`
}
