export interface ISeekBarProps {
  duration: number
  id: string
  label: string
  value: number
  valueText: string
  range?: null | { end: null | number; start: number }
  tone?: 'accent' | 'dark'
  onChange: (value: number) => void
}
