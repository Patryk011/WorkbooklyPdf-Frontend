export const stackOffsets = (tops: ReadonlyArray<number>, heights: ReadonlyArray<number>, gap: number) =>
  tops.reduce<Array<number>>((offsets, top, index) => {
    const previousEnd = (offsets[index - 1] ?? -Infinity) + (heights[index - 1] ?? 0) + gap
    return [...offsets, Math.max(top, previousEnd)]
  }, [])
