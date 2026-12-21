import { useState } from 'react'

import { Button } from '@/atoms/Button/Button'
import { Typography } from '@/atoms/Typography/Typography'

import { explanationMessages } from './Explanation.messages'
import type { IExplanationProps } from './Explanation.types'

import styles from './Explanation.module.scss'

export const Explanation = ({ id, messages, text }: IExplanationProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const resolvedMessages = { ...explanationMessages, ...messages }

  return (
    <div className={styles.explanation}>
      <Button
        aria-controls={id}
        aria-expanded={isOpen}
        className={styles.toggle}
        variant="quiet"
        onClick={() => setIsOpen(!isOpen)}
      >
        {resolvedMessages.toggle}
      </Button>
      <Typography as="p" className={styles.text} hidden={!isOpen} id={id}>
        {text}
      </Typography>
    </div>
  )
}
