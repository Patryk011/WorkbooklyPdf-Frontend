import { useState } from 'react'

import { formatDateTime } from '@/utils/formatDateTime/formatDateTime'
import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { pluralize } from '@/utils/pluralize/pluralize'

import { toErrorMessage } from '@/api/toErrorMessage/toErrorMessage'

import { useImportAnswers } from '@/hooks/api/books/useImportAnswers/useImportAnswers'

import { Button } from '@/atoms/Button/Button'
import { Typography } from '@/atoms/Typography/Typography'

import { Dialog } from '@/molecules/Dialog/Dialog'
import { DropZone } from '@/molecules/DropZone/DropZone'
import { Notice } from '@/molecules/Notice/Notice'

import {
  restoreAnswersDialogForms as forms,
  restoreAnswersDialogMessages as messages,
} from './RestoreAnswersDialog.messages'
import type { IRestoreAnswersDialogProps, TBackupResult } from './RestoreAnswersDialog.types'
import { parseBackup } from './RestoreAnswersDialog.utils'

import styles from './RestoreAnswersDialog.module.scss'

export const RestoreAnswersDialog = ({ book, id, onClose }: IRestoreAnswersDialogProps) => {
  const importAnswers = useImportAnswers(book.id)
  const [result, setResult] = useState<null | TBackupResult>(null)

  const backup = result?.backup

  const handleFiles = async ([file]: Array<File>) => {
    if (file) {
      importAnswers.reset()
      setResult({ backup: parseBackup(await file.text()), fileName: file.name })
    }
  }

  return (
    <Dialog id={id} title={messages.title} onClose={onClose}>
      <Typography as="p">{formatMessage(messages.consequences, { title: book.title })}</Typography>
      <DropZone
        accept=".json"
        disabled={importAnswers.isPending}
        hint={messages.dropHint}
        id={`${id}-file`}
        label={result?.fileName ?? messages.dropLabel}
        onFiles={(files) => void handleFiles(files)}
      />
      {backup && (
        <Typography as="p" color="muted">
          {formatMessage(messages.summary, {
            answers: pluralize(backup.answers.length, forms.answers),
            date: formatDateTime(backup.exportedAt),
          })}
        </Typography>
      )}
      {backup && backup.bookTitle !== book.title && (
        <Notice tone="warning">{formatMessage(messages.otherBook, { title: backup.bookTitle })}</Notice>
      )}
      {result && !backup && <Notice tone="error">{messages.invalid}</Notice>}
      {importAnswers.isError && <Notice tone="error">{toErrorMessage(importAnswers.error)}</Notice>}
      <div className={styles.actions}>
        <Button variant="secondary" onClick={onClose}>
          {messages.cancel}
        </Button>
        <Button
          disabled={!backup || importAnswers.isPending}
          onClick={() => backup && importAnswers.mutate(backup, { onSuccess: onClose })}
        >
          {messages.submit}
        </Button>
      </div>
    </Dialog>
  )
}
