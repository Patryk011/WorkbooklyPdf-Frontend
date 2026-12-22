import type { TApiFieldOption } from '@/api/api.types'

const letters = [...'abcdefghijklmnopqrstuvwxyz']

export const addOption = (options: ReadonlyArray<TApiFieldOption>): Array<TApiFieldOption> => {
  const letter = letters.find((candidate) => !options.some(({ value }) => value === candidate))
  return letter ? [...options.map(({ box: _box, ...option }) => option), { value: letter }] : [...options]
}
