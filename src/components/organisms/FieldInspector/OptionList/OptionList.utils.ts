import type { FieldOption } from '@/api/generated/types.gen'

const letters = [...'abcdefghijklmnopqrstuvwxyz']

export const addOption = (options: ReadonlyArray<FieldOption>): Array<FieldOption> => {
  const letter = letters.find((candidate) => !options.some(({ value }) => value === candidate))
  return letter ? [...options.map(({ box: _box, ...option }) => option), { value: letter }] : [...options]
}
