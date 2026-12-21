export const isLocked = (lockedUntil: null | string, now = Date.now()): lockedUntil is string =>
  !!lockedUntil && Date.parse(lockedUntil) > now
