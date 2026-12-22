import type { FieldOption } from '@/api/generated/types.gen'

const letters = [...'abcdefghijklmnopqrstuvwxyz']

// A new option has no place on the page, so all options go back to equal columns of the field.
export const addOption = (options: ReadonlyArray<FieldOption>): Array<FieldOption> => {
  const letter = letters.find((candidate) => !options.some(({ value }) => value === candidate))
  return letter ? [...options.map(({ box: _box, ...option }) => option), { value: letter }] : [...options]
}
