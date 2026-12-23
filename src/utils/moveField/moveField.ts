import type { TApiBox, TApiConfigField } from '@/api/api.types'

import { moveOptionBox } from './moveField.utils'

export const moveField = (field: TApiConfigField, box: TApiBox): TApiConfigField => ({
  ...field,
  box,
  ...(field.options && {
    options: field.options.map((option) =>
      option.box ? { ...option, box: moveOptionBox(option.box, field.box, box) } : option,
    ),
  }),
})
