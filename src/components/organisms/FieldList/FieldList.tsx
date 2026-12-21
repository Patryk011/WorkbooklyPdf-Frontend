import { useState } from 'react'

import { Link } from '@tanstack/react-router'

import { findUnassignedMedia } from '@/utils/editConfig/editConfig'
import { isToReview } from '@/utils/fieldReview/fieldReview'
import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { Button } from '@/atoms/Button/Button'
import { Icon } from '@/atoms/Icon/Icon'
import { Typography } from '@/atoms/Typography/Typography'

import { Menu } from '@/molecules/Menu/Menu'

import { fieldListMessages as messages } from './FieldList.messages'
import type { IFieldListProps } from './FieldList.types'
import { countFields, listExercises } from './FieldList.utils'

import styles from './FieldList.module.scss'

export const FieldList = ({ bookId, config, exercises, onAssignMedia, page, selectedId }: IFieldListProps) => {
  const [isReviewOnly, setIsReviewOnly] = useState(false)

  const pageGroups = listExercises(config, (_exercise, _field, fieldPage) => fieldPage === page)
  // Fields to check are listed for the whole book, so none is missed on a page nobody opened.
  const reviewGroups = listExercises(config, isToReview)
  const groups = isReviewOnly ? reviewGroups : pageGroups
  const unassignedMedia = findUnassignedMedia(config)

  const filters = [
    { isOn: !isReviewOnly, label: formatMessage(messages.all, { count: countFields(pageGroups) }), value: false },
    { isOn: isReviewOnly, label: formatMessage(messages.review, { count: countFields(reviewGroups) }), value: true },
  ]

  return (
    <div className={styles.fieldList}>
      <div aria-label={messages.filter} className={styles.filter} role="group">
        {filters.map(({ isOn, label, value }) => (
          <button
            key={label}
            aria-pressed={isOn}
            className={styles.segment}
            type="button"
            onClick={() => setIsReviewOnly(value)}
          >
            <Typography color={isOn ? 'default' : 'muted'} variant="smallStrong">
              {label}
            </Typography>
          </button>
        ))}
      </div>

      <div className={styles.groups}>
        {!groups.length && (
          <Typography as="p" color="muted">
            {isReviewOnly ? messages.emptyReview : messages.emptyPage}
          </Typography>
        )}
        {groups.map(({ exercise, fields, page: groupPage, unitNumber }) => (
          <section key={exercise.id} className={styles.group}>
            <Typography as="h2" color="muted" variant="smallStrong">
              {formatMessage(groupPage === page ? messages.exercise : messages.otherPage, {
                label: exercise.label,
                page: groupPage,
              })}
            </Typography>
            <ul className={styles.group}>
              {fields.map((field) => {
                const isSelected = field.id === selectedId
                return (
                  <li key={field.id}>
                    <Link
                      aria-current={isSelected || undefined}
                      className={styles.field}
                      hash={field.id}
                      hashScrollIntoView={false}
                      params={{ bookId, unitNumber: String(unitNumber) }}
                      replace
                      search={({ version, zoom }) => ({ page: groupPage, version, zoom })}
                      to="/books/$bookId/edit/$unitNumber"
                      {...toDataAttributes({ selected: isSelected })}
                    >
                      <Typography className={styles.number} color="muted" variant="smallStrong">
                        {exercise.label}.{exercise.fields.indexOf(field) + 1}
                      </Typography>
                      <Typography className={styles.answer} color={isSelected ? 'accent' : 'default'}>
                        {field.answers?.[0] || (field.type === 'open' ? '' : messages.emptyAnswer)}
                      </Typography>
                      {isToReview(exercise, field) && (
                        <Icon
                          aria-hidden={false}
                          aria-label={messages.needsReview}
                          className={styles.warning}
                          name="warn"
                          role="img"
                          size={16}
                        />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>

      {unassignedMedia.length > 0 && (
        <section className={styles.media}>
          <Typography as="h2" color="warning" variant="smallStrong">
            {unassignedMedia.length > 1 ? messages.unassignedMany : messages.unassigned}
          </Typography>
          {unassignedMedia.map(({ file, id }) => {
            const fileName = file.split('/').at(-1) ?? file
            const label = formatMessage(messages.assignLabel, { file: fileName })
            return (
              <div key={id} className={styles.mediaFile}>
                <Typography className={styles.answer}>{fileName}</Typography>
                <Menu
                  id={`assign-${id}`}
                  label={label}
                  items={exercises.map((exercise) => ({
                    label: formatMessage(messages.exercise, { label: exercise.label }),
                    onSelect: () => onAssignMedia(exercise.id, id),
                  }))}
                  renderTrigger={(triggerProps) => (
                    <Button {...triggerProps} aria-label={label} disabled={!exercises.length} variant="quiet">
                      {messages.assign}
                    </Button>
                  )}
                />
              </div>
            )
          })}
        </section>
      )}
    </div>
  )
}
