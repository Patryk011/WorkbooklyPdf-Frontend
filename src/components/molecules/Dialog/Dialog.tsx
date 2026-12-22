import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

import { useOverlayLayer } from '@/hooks/useOverlayLayer/useOverlayLayer'

import { ModalContext } from '@/providers/ModalProvider/ModalProvider.consts'

import { IconButton } from '@/atoms/IconButton/IconButton'
import { Typography } from '@/atoms/Typography/Typography'

import { dialogMessages } from './Dialog.messages'
import type { IDialogProps } from './Dialog.types'

import styles from './Dialog.module.scss'

export const Dialog = ({ children, id, messages, onClose, title, width = 600 }: IDialogProps) => {
  const { layer } = useOverlayLayer(ModalContext, 'ModalProvider')
  const dialog = useRef<HTMLDialogElement>(null)

  const resolvedMessages = { ...dialogMessages, ...messages }
  const titleId = `${id}-title`

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [layer])

  return (
    layer &&
    createPortal(
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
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
            <Typography as="h2" id={titleId} variant="heading2">
              {title}
            </Typography>
            <IconButton icon="x" label={resolvedMessages.close} onClick={onClose} />
          </div>
          {children}
        </div>
      </dialog>,
      layer,
    )
  )
}
