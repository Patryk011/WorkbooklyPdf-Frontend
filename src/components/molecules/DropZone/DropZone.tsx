import { useState } from 'react'

import { joinClassNames } from '@/utils/joinClassNames/joinClassNames'
import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { Icon } from '@/atoms/Icon/Icon'
import { Typography } from '@/atoms/Typography/Typography'

import type { IDropZoneProps } from './DropZone.types'

import styles from './DropZone.module.scss'

export const DropZone = ({ className, hint, label, onFiles, ...props }: IDropZoneProps) => {
  const [isDraggedOver, setIsDraggedOver] = useState(false)

  return (
    <label
      {...toDataAttributes({ 'dragged-over': isDraggedOver })}
      className={joinClassNames(styles.dropZone, className)}
      htmlFor={props.id}
      onDragLeave={() => setIsDraggedOver(false)}
      onDragOver={(event) => {
        event.preventDefault()
        setIsDraggedOver(!props.disabled)
      }}
      onDrop={(event) => {
        event.preventDefault()
        setIsDraggedOver(false)
        if (!props.disabled) {
          onFiles([...event.dataTransfer.files])
        }
      }}
    >
      <input
        {...props}
        className={styles.input}
        type="file"
        onChange={(event) => {
          const input = event.target
          onFiles([...(input.files ?? [])])
          // Clearing the value lets the same file be picked again after it was removed from the list.
          input.value = ''
        }}
      />
      <Icon name="upload" size={24} />
      <Typography color="inherit" variant="bodyMedium">
        {label}
      </Typography>
      <Typography color="muted" variant="small">
        {hint}
      </Typography>
    </label>
  )
}
