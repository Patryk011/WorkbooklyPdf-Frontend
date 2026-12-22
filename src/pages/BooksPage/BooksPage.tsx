import { isDemoSite } from '@/utils/isDemoSite/isDemoSite'

import { useBooks } from '@/hooks/api/books/useBooks/useBooks'
import { useMe } from '@/hooks/api/me/useMe/useMe'
import { useModal } from '@/hooks/useModal/useModal'

import { Button } from '@/atoms/Button/Button'
import { Typography } from '@/atoms/Typography/Typography'

import { AddBookDialog } from '@/organisms/AddBookDialog/AddBookDialog'
import { BookRow } from '@/organisms/BookRow/BookRow'
import { DemoGuide } from '@/organisms/DemoGuide/DemoGuide'

import { booksPageMessages as messages } from './BooksPage.messages'
import { toCoverTones } from './BooksPage.utils'

import styles from './BooksPage.module.scss'

export const BooksPage = () => {
  const { data: books } = useBooks()
  const { data: me } = useMe()
  const addDialog = useModal('add-book')

  const coverTones = toCoverTones(books)
  const addButton = me?.role !== 'DEMO' && (
    <Button className={styles.add} icon="plus" onClick={addDialog.open}>
      {messages.add}
    </Button>
  )

  return (
    <>
      {isDemoSite && <DemoGuide />}
      {books.length ? (
        <>
          <div className={styles.header}>
            <Typography as="h1" variant="heading1">
              {messages.title}
            </Typography>
            {addButton}
          </div>
          <ul>
            {books.map((book, index) => (
              <BookRow key={book.id} book={book} tone={coverTones[index] ?? 'accent'} />
            ))}
          </ul>
        </>
      ) : (
        <div className={styles.empty}>
          <Typography as="h1" variant="heading1">
            {messages.emptyTitle}
          </Typography>
          <Typography as="p" color="muted">
            {messages.emptyHint}
          </Typography>
          {addButton}
        </div>
      )}
      {addDialog.isOpen && <AddBookDialog id="add-book" onClose={addDialog.close} />}
    </>
  )
}
