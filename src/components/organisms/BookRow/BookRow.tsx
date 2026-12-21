import { useNavigate } from '@tanstack/react-router'

import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { pluralize } from '@/utils/pluralize/pluralize'

import { toErrorMessage } from '@/api/toErrorMessage/toErrorMessage'

import { useExportAnswers } from '@/hooks/api/books/useExportAnswers/useExportAnswers'
import { useMe } from '@/hooks/api/me/useMe/useMe'
import { useModal } from '@/hooks/useModal/useModal'

import { ButtonLink } from '@/atoms/ButtonLink/ButtonLink'
import { IconButton } from '@/atoms/IconButton/IconButton'
import { Typography } from '@/atoms/Typography/Typography'

import { BookCover } from '@/molecules/BookCover/BookCover'
import { Menu } from '@/molecules/Menu/Menu'
import { UnitProgress } from '@/molecules/UnitProgress/UnitProgress'

import { DeleteBookDialog } from '@/organisms/DeleteBookDialog/DeleteBookDialog'
import { RestoreAnswersDialog } from '@/organisms/RestoreAnswersDialog/RestoreAnswersDialog'

import { bookRowForms as forms, bookRowMessages as messages } from './BookRow.messages'
import type { IBookRowProps } from './BookRow.types'
import { summarizeAnswers, toCoverLabel } from './BookRow.utils'

import styles from './BookRow.module.scss'

export const BookRow = ({ book, tone }: IBookRowProps) => {
  const navigate = useNavigate()
  const { data: me } = useMe()
  const exportAnswers = useExportAnswers()
  const deleteDialog = useModal(`delete-book-${book.id}`)
  const restoreDialog = useModal(`restore-answers-${book.id}`)

  const { answered, total } = summarizeAnswers(book.units)
  const unitCount = pluralize(book.units.length, forms.units)
  const unitNumber = book.lastPosition?.unitNumber ?? book.units[0]?.number ?? 1
  const isDemoAccount = me?.role === 'DEMO'

  const answerItems = [
    {
      icon: 'download' as const,
      label: messages.export,
      onSelect: () => exportAnswers.mutate(book.id),
    },
    { icon: 'restore' as const, label: messages.restore, onSelect: restoreDialog.open },
  ]
  const ownerItems = [
    {
      icon: 'edit' as const,
      label: messages.edit,
      onSelect: () =>
        void navigate({
          params: { bookId: book.id, unitNumber: String(unitNumber) },
          to: '/books/$bookId/edit/$unitNumber',
        }),
    },
    ...answerItems,
    { icon: 'trash' as const, isDanger: true, label: messages.delete, onSelect: deleteDialog.open },
  ]

  return (
    <li className={styles.bookRow}>
      <BookCover label={book.demo ? messages.demoCover : toCoverLabel(book.title)} tone={tone} />
      <div className={styles.text}>
        <Typography as="h2" variant="heading2">
          {book.title}
        </Typography>
        <Typography color="muted">
          {[book.demo ? messages.demoBook : book.edition, unitCount].filter(Boolean).join(', ')}
        </Typography>
        <Typography>{answered ? formatMessage(messages.answers, { answered, total }) : messages.noAnswers}</Typography>
      </div>
      <UnitProgress units={book.units} />
      <div className={styles.open}>
        <ButtonLink
          aria-label={`${book.title}: ${book.lastPosition ? formatMessage(messages.continue, { unitNumber }) : messages.start}`}
          params={{ bookId: book.id, unitNumber: String(unitNumber) }}
          search={{ page: book.lastPosition?.page }}
          to="/books/$bookId/units/$unitNumber"
        >
          {book.lastPosition ? formatMessage(messages.continue, { unitNumber }) : messages.start}
        </ButtonLink>
        <Typography color="muted" variant="small">
          {book.lastPosition
            ? formatMessage(messages.lastPosition, { page: book.lastPosition.page, unitNumber })
            : `${unitCount}, ${pluralize(book.exerciseCount, forms.exercises)}`}
        </Typography>
        {exportAnswers.isError && (
          <Typography color="error" role="alert" variant="small">
            {toErrorMessage(exportAnswers.error)}
          </Typography>
        )}
      </div>
      <Menu
        className={styles.menu}
        id={`book-menu-${book.id}`}
        items={isDemoAccount ? answerItems : ownerItems}
        label={book.title}
        renderTrigger={(triggerProps) => (
          <IconButton {...triggerProps} icon="more" label={formatMessage(messages.menu, { title: book.title })} />
        )}
      />
      {deleteDialog.isOpen && (
        <DeleteBookDialog book={book} id={`delete-book-${book.id}`} onClose={deleteDialog.close} />
      )}
      {restoreDialog.isOpen && (
        <RestoreAnswersDialog book={book} id={`restore-answers-${book.id}`} onClose={restoreDialog.close} />
      )}
    </li>
  )
}
