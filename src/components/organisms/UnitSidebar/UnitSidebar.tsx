import { Link } from '@tanstack/react-router'

import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { useBookProgress } from '@/hooks/api/books/useBookProgress/useBookProgress'

import { Icon } from '@/atoms/Icon/Icon'
import { Typography } from '@/atoms/Typography/Typography'

import { unitSidebarMessages as messages } from './UnitSidebar.messages'
import type { IUnitSidebarProps } from './UnitSidebar.types'
import { summarizeUnit, toExerciseName, toExerciseStatus, toPercent } from './UnitSidebar.utils'

import styles from './UnitSidebar.module.scss'

export const UnitSidebar = ({ activeExerciseId, answers, bookId, checks, config, unit }: IUnitSidebarProps) => {
  const { data: progress } = useBookProgress(bookId)

  return (
    <nav aria-label={messages.navigation} className={styles.unitSidebar}>
      <ul className={styles.list}>
        {config.units.map((listedUnit) => {
          const isOpen = listedUnit.number === unit.number
          return (
            <li key={listedUnit.number}>
              <Link
                aria-current={isOpen || undefined}
                className={styles.unit}
                params={{ bookId, unitNumber: String(listedUnit.number) }}
                search={({ zoom }) => ({ zoom })}
                to="/books/$bookId/units/$unitNumber"
              >
                <Icon className={styles.arrow} name={isOpen ? 'down' : 'right'} size={16} />
                <Typography variant="bodyMedium">
                  {formatMessage(messages.unit, { number: listedUnit.number })}
                </Typography>
                <Typography className={styles.title} color="muted">
                  {listedUnit.title}
                </Typography>
                <Typography color="muted" variant="small">
                  {toPercent(
                    isOpen
                      ? summarizeUnit(unit, answers)
                      : progress?.find(({ number }) => number === listedUnit.number),
                  )}
                </Typography>
              </Link>
              {isOpen && (
                <ul className={styles.list}>
                  {unit.exercises.map((exercise) => {
                    const isActive = exercise.id === activeExerciseId
                    const check = checks.get(exercise.id)
                    return (
                      <li key={exercise.id}>
                        <Link
                          aria-current={isActive ? 'location' : undefined}
                          className={styles.exercise}
                          hash={exercise.id}
                          params={{ bookId, unitNumber: String(unit.number) }}
                          search={({ zoom }) => ({ page: unit.pageFrom + exercise.page - 1, zoom })}
                          to="/books/$bookId/units/$unitNumber"
                          {...toDataAttributes({ active: isActive })}
                        >
                          <Typography
                            className={styles.title}
                            color={isActive ? 'accent' : 'default'}
                            variant={isActive ? 'bodyMedium' : 'body'}
                          >
                            {toExerciseName(exercise, config.media)}
                          </Typography>
                          <Typography color={check ? 'default' : 'muted'} variant="small">
                            {toExerciseStatus(exercise, answers, check)}
                          </Typography>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
