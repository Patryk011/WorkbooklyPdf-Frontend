const format = (value: number, unit: string) =>
  new Intl.NumberFormat('pl', {
    maximumFractionDigits: value < 100 ? 1 : 0,
    style: 'unit',
    unit,
    unitDisplay: 'short',
  }).format(value)

export const formatFileSize = (bytes: number) => {
  if (bytes < 1_000_000) {
    return format(bytes / 1000, 'kilobyte')
  }
  return format(bytes / 1_000_000, 'megabyte')
}
