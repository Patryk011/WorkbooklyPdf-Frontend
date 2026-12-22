import { expect, test } from 'vitest'

import { theme } from '@/theme/theme'
import { themeToCss } from '@/theme/theme.utils'

test('theme values become kebab-cased CSS variables', () => {
  const css = themeToCss(theme)

  expect(css).toContain('  --colors-accent-default: #1d3f8f;')
  expect(css).toContain('  --typography-body-medium-font-size: 15px;')
  expect(css).toContain('  --spacing-8: 8px;')
})
