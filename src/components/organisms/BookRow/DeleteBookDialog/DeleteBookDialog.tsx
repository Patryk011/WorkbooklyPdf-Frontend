import { useState } from 'react'

import { formatDateTime } from '@/utils/formatDateTime/formatDateTime'
import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { pluralize } from '@/utils/pluralize/pluralize'

import { toErrorMessage } from '@/api/toErrorMessage/toErrorMessage'

import { useDeleteBook } from '@/hooks/api/books/useDeleteBook/useDeleteBook'
import { useExportAnswers } from '@/hooks/api/books/useExportAnswers/useExportAnswers'
import { useLatestBackup } from '@/hooks/api/books/useLatestBackup/useLatestBackup'
import { useMe } from '@/hooks/api/me/useMe/useMe'

import { Button } from '@/atoms/Button/Button'
import { Typography } from '@/atoms/Typography/Typography'

import { CopyableCode } from '@/molecules/CopyableCode/CopyableCode'
import { Dialog } from '@/molecules/Dialog/Dialog'
import { Notice } from '@/molecules/Notice/Notice'
import { TextField } from '@/molecules/TextField/TextField'

import { backupCommand } from './DeleteBookDialog.consts'
import { deleteBookDialogForms as forms, deleteBookDialogMessages as messages } from './DeleteBookDialog.messages'
import type { IDeleteBookDialogProps } from './DeleteBookDialog.types'

import styles from './DeleteBookDialog.module.scss'

export const DeleteBookDialog = ({ book, id, onClose }: IDeleteBookDialogProps) => {
  const { data: me } = useMe()
  const { data: backup } = useLatestBackup()
  const deleteBook = useDeleteBook()
  const exportAnswers = useExportAnswers()
  const [typedTitle, setTypedTitle] = useState('')

  const answeredCount = book.units.reduce((sum, { answered }) => sum + answered, 0)
  const error = deleteBook.error ?? exportAnswers.error

  return (
    <Dialog id={id} title={formatMessage(messages.title, { title: book.title })} onClose={onClose}>
      <Typography as="p">
        {formatMessage(messages.consequences, { answers: pluralize(answeredCount, forms.answers) })}
      </Typography>

      <div className={styles.backup}>
        <Typography as="h3" variant="heading3">
          {messages.backupTitle}
        </Typography>
        {backup && (
          <Typography color="muted" variant="small">
            {backup.createdAt
              ? formatMessage(messages.latestBackup, { date: formatDateTime(backup.createdAt) })
              : messages.noBackup}
          </Typography>
        )}
        <Button
          disabled={exportAnswers.isPending}
          icon="download"
          variant="secondary"
          onClick={() => exportAnswers.mutate({ bookId: book.id })}
        >
          {messages.download}
        </Button>
        {me?.role === 'ADMIN' && (
          <>
            <Typography>{messages.fullBackup}</Typography>
            <CopyableCode className={styles.command} code={backupCommand} isFramed />
          </>
        )}
      </div>

      <form
        className={styles.form}
        id={`${id}-form`}
        onSubmit={(event) => {
          event.preventDefault()
          deleteBook.mutate({ bookId: book.id }, { onSuccess: onClose })
        }}
      >
        <TextField
          autoComplete="off"
          autoFocus
          id={`${id}-title-confirmation`}
          label={messages.confirmation}
          value={typedTitle}
          onChange={(event) => setTypedTitle(event.target.value)}
        />
        {error && <Notice tone="error">{toErrorMessage(error)}</Notice>}
        <div className={styles.actions}>
          <Button variant="secondary" onClick={onClose}>
            {messages.cancel}
          </Button>
          <Button
            disabled={typedTitle.trim() !== book.title.trim() || deleteBook.isPending}
            type="submit"
            variant="danger"
          >
            {messages.submit}
          </Button>
        </div>
      </form>
    </Dialog>
  )
}
