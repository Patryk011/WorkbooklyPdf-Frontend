import { expect, test } from 'vitest'

import { formatPlayTime, nextRate, nextRepeat } from '@/hooks/useMediaPlayer/useMediaPlayer.utils'

test('formatPlayTime shows minutes and seconds, also before the length is known', () => {
  expect([0, 48.9, 130, Number.NaN].map(formatPlayTime)).toEqual(['0:00', '0:48', '2:10', '0:00'])
})

test('nextRate goes through all speeds', () => {
  expect([1, 1.25, 0.75].map(nextRate)).toEqual([1.25, 0.75, 1])
})

test('nextRepeat marks the start, then the end, then turns off', () => {
  const started = nextRepeat(null, 4)
  const ended = nextRepeat(started, 9)

  expect(started).toEqual({ end: null, start: 4 })
  expect(ended).toEqual({ end: 9, start: 4 })
  expect(nextRepeat(ended, 12)).toBeNull()
  expect(nextRepeat(started, 2)).toBeNull()
})
