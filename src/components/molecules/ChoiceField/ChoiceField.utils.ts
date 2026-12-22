import type { Box, FieldOption } from '@/api/generated/types.gen'

// Options without their own box share the field's box in equal columns.
export const toOptionBox = (box: Box, options: ReadonlyArray<FieldOption>, index: number): Box => {
  const width = box.w / options.length
  return options[index]?.box ?? { ...box, w: width, x: box.x + width * index }
}
