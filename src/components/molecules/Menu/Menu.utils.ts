export const nextMenuIndex = (key: string, index: number, count: number) => {
  const nextIndexes: Record<string, number> = {
    ArrowDown: (index + 1) % count,
    ArrowUp: (index - 1 + count) % count,
    End: count - 1,
    Home: 0,
  }
  return nextIndexes[key] ?? null
}
