import { useEffect, useRef } from 'react'

import { IconButton } from '@/atoms/IconButton/IconButton'
import { Typography } from '@/atoms/Typography/Typography'

import type { IDialogProps } from './Dialog.types'

import styles from './Dialog.module.scss'

export const Dialog = ({ children, id, onClose, title, width = 600 }: IDialogProps) => {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-title`}
      className={styles.dialog}
      id={id}
      style={{ width }}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <div className={styles.content}>
        <div className={styles.header}>
          <Typography as="h2" id={`${id}-title`} variant="heading2">
            {title}
          </Typography>
          <IconButton icon="x" label="Zamknij" onClick={onClose} />
        </div>
        {children}
      </div>
    </dialog>
  )
}
