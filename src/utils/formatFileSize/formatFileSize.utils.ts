export const formatUnit = (value: number, unit: string) =>
  new Intl.NumberFormat('pl', {
    maximumFractionDigits: value < 100 ? 1 : 0,
    style: 'unit',
    unit,
    unitDisplay: 'short',
  }).format(value)
