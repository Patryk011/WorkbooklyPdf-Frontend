import type { CSSProperties } from 'react'

import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import type { ISeekBarProps } from './SeekBar.types'

import styles from './SeekBar.module.scss'

export const SeekBar = ({ duration, id, label, onChange, range, tone = 'accent', value, valueText }: ISeekBarProps) => {
  const toPercent = (time: number) => `${duration ? (time / duration) * 100 : 0}%`

  return (
    <div
      {...toDataAttributes({ tone })}
      className={styles.seekBar}
      style={{ '--seek-progress': toPercent(value) } as CSSProperties}
    >
      {range && (
        <span
          aria-hidden
          className={styles.range}
          style={{ left: toPercent(range.start), right: `calc(100% - ${toPercent(range.end ?? range.start)})` }}
        />
      )}
      <input
        aria-label={label}
        aria-valuetext={valueText}
        className={styles.input}
        disabled={!duration}
        id={id}
        max={duration || 1}
        min={0}
        step="any"
        type="range"
        value={value}
        onChange={(event) => onChange(event.target.valueAsNumber)}
      />
    </div>
  )
}
