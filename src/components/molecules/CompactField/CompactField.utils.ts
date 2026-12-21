export const formatFraction = (value: number) => value.toFixed(3).replace('.', ',')

export const parseFraction = (text: string) => {
  const value = Number(text.trim().replace(',', '.'))
  return text.trim() && value >= 0 && value <= 1 ? value : null
}
