import type { Box, FieldOption } from '@/api/generated/types.gen'

export const toOptionBox = (box: Box, options: ReadonlyArray<FieldOption>, index: number): Box => {
  const width = box.w / options.length
  return options[index]?.box ?? { ...box, w: width, x: box.x + width * index }
}
