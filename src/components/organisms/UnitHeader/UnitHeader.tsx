import { useNavigate } from '@tanstack/react-router'

import { findNeighbours } from '@/utils/findNeighbours/findNeighbours'
import { formatMessage } from '@/utils/formatMessage/formatMessage'

import { IconButton } from '@/atoms/IconButton/IconButton'
import { Typography } from '@/atoms/Typography/Typography'

import { SaveStatus } from '@/molecules/SaveStatus/SaveStatus'
import { TopBar } from '@/molecules/TopBar/TopBar'
import { ZoomControl } from '@/molecules/ZoomControl/ZoomControl'

import { UserMenu } from '@/organisms/UserMenu/UserMenu'

import { unitHeaderMessages as messages } from './UnitHeader.messages'
import type { IUnitHeaderProps } from './UnitHeader.types'

import styles from './UnitHeader.module.scss'

export const UnitHeader = ({ bookId, config, page, saveStatus, unit, zoom }: IUnitHeaderProps) => {
  const navigate = useNavigate()
  const { next, previous } = findNeighbours(config.units, unit.number, page)

  const openPage = (position: typeof next) =>
    position &&
    void navigate({
      params: { bookId, unitNumber: String(position.unitNumber) },
      search: { page: position.page, zoom },
      to: '/books/$bookId/units/$unitNumber',
    })

  return (
    <TopBar
      center={
        <>
          <IconButton
            disabled={!previous}
            icon="left"
            label={messages.previousPage}
            onClick={() => openPage(previous)}
          />
          <Typography aria-live="polite" className={styles.page} variant="bodyMedium">
            {formatMessage(messages.page, { page, total: config.units.at(-1)?.pageTo ?? page })}
          </Typography>
          <IconButton disabled={!next} icon="right" label={messages.nextPage} onClick={() => openPage(next)} />
          <div className={styles.zoom}>
            <ZoomControl
              zoom={zoom}
              onChange={(newZoom) =>
                void navigate({
                  hash: true,
                  params: { bookId, unitNumber: String(unit.number) },
                  replace: true,
                  search: { page, zoom: newZoom },
                  to: '/books/$bookId/units/$unitNumber',
                })
              }
            />
          </div>
        </>
      }
      left={
        <>
          <IconButton icon="left" label={messages.back} onClick={() => void navigate({ to: '/books' })} />
          <div className={styles.title}>
            <Typography as="h1" className={styles.line} variant="bodyMedium">
              {config.book.title}
            </Typography>
            <Typography className={styles.line} color="muted" variant="small">
              {formatMessage(messages.unit, { number: unit.number, title: unit.title })}
            </Typography>
          </div>
        </>
      }
      right={
        <>
          <SaveStatus status={saveStatus} />
          <UserMenu />
        </>
      }
    />
  )
}
