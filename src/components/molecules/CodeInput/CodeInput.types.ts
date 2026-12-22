export interface ICodeInputProps {
  id: string
  label: string
  value: string
  error?: string
  isLabelVisible?: boolean
  onChange: (value: string) => void
}
