import { describe, expect, it } from 'vitest'

import { measureDropdown } from '@/hooks/useDropdown/useDropdown.utils'

const panel = { height: 100, width: 200 }
const viewport = { height: 600, width: 800 }

describe('measureDropdown', () => {
  it('opens below the anchor, aligned to its right edge', () => {
    expect(measureDropdown({ bottom: 50, right: 500, top: 20 }, panel, viewport)).toEqual({ left: 300, top: 70 })
  })

  it('opens above when there is no room below', () => {
    expect(measureDropdown({ bottom: 590, right: 500, top: 560 }, panel, viewport)).toEqual({ left: 300, top: 440 })
  })

  it('stays inside the viewport', () => {
    expect(measureDropdown({ bottom: 50, right: 100, top: 20 }, panel, viewport).left).toBe(8)
    expect(measureDropdown({ bottom: 50, right: 900, top: 20 }, panel, viewport).left).toBe(592)
  })
})
