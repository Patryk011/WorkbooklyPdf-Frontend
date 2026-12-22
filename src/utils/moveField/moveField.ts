import type { Box, ConfigField } from '@/api/generated/types.gen'

import { moveOptionBox } from './moveField.utils'

export const moveField = (field: ConfigField, box: Box): ConfigField => ({
  ...field,
  box,
  ...(field.options && {
    options: field.options.map((option) =>
      option.box ? { ...option, box: moveOptionBox(option.box, field.box, box) } : option,
    ),
  }),
})
