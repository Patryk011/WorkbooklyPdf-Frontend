import { Button } from '@/atoms/Button/Button'

import { Notice } from '@/molecules/Notice/Notice'

import { pdfDeskMessages as messages } from './PdfDesk.messages'
import type { IPdfDeskProps } from './PdfDesk.types'

import styles from './PdfDesk.module.scss'

export const PdfDesk = ({ children, isError, onRetry }: IPdfDeskProps) => (
  <div className={styles.desk}>
    {isError ? (
      <div className={styles.error}>
        <Notice tone="error">{messages.error}</Notice>
        <Button variant="secondary" onClick={onRetry}>
          {messages.retry}
        </Button>
      </div>
    ) : (
      <div className={styles.content}>{children}</div>
    )}
  </div>
)
