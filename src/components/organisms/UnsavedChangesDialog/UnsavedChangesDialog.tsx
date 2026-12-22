import { Button } from '@/atoms/Button/Button'
import { Typography } from '@/atoms/Typography/Typography'

import { Dialog } from '@/molecules/Dialog/Dialog'

import { unsavedChangesDialogMessages as messages } from './UnsavedChangesDialog.messages'
import type { IUnsavedChangesDialogProps } from './UnsavedChangesDialog.types'

import styles from './UnsavedChangesDialog.module.scss'

export const UnsavedChangesDialog = ({ onDiscard, onStay }: IUnsavedChangesDialogProps) => (
  <Dialog id="unsaved-changes" title={messages.title} width={480} onClose={onStay}>
    <Typography as="p">{messages.description}</Typography>
    <div className={styles.actions}>
      <Button variant="secondary" onClick={onStay}>
        {messages.stay}
      </Button>
      <Button variant="danger" onClick={onDiscard}>
        {messages.discard}
      </Button>
    </div>
  </Dialog>
)
