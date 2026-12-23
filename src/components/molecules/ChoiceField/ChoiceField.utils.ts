import type { TApiBox, TApiFieldOption } from '@/api/api.types'

export const toOptionBox = (box: TApiBox, options: ReadonlyArray<TApiFieldOption>, index: number): TApiBox => {
  const width = box.w / options.length
  return options[index]?.box ?? { ...box, w: width, x: box.x + width * index }
}
