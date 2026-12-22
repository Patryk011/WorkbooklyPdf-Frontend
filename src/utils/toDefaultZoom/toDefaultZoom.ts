// The page, the exercise cards and the sidebar fit next to each other at 125% only on wide windows.
export const toDefaultZoom = (windowWidth: number) => (windowWidth < 1424 ? 100 : 125)
