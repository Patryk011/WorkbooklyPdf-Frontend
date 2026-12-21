import { BareInput } from '@/atoms/BareInput/BareInput'
import { Typography } from '@/atoms/Typography/Typography'

import type { ICompactFieldProps } from './CompactField.types'
import { formatFraction, parseFraction } from './CompactField.utils'

import styles from './CompactField.module.scss'

export const CompactField = ({ id, label, onChange, prefix, value }: ICompactFieldProps) => {
  const text = formatFraction(value)

  return (
    <label className={styles.compactField} htmlFor={id}>
      <Typography aria-hidden color="muted" variant="small">
        {prefix}
      </Typography>
      {/* The key resets the typed text when the box changes on the page. */}
      <BareInput
        key={text}
        aria-label={label}
        defaultValue={text}
        id={id}
        inputMode="decimal"
        onBlur={(event) => {
          const input = event.target
          const newValue = parseFraction(input.value)
          if (newValue !== null && input.value !== text) {
            onChange(newValue)
            return
          }
          input.value = text
        }}
        onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.blur()}
      />
    </label>
  )
}
