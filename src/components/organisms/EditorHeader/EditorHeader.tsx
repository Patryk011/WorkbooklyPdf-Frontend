import { useNavigate } from '@tanstack/react-router'

import { findNeighbours } from '@/utils/findNeighbours/findNeighbours'
import { formatDateTime } from '@/utils/formatDateTime/formatDateTime'
import { formatMessage } from '@/utils/formatMessage/formatMessage'

import { useConfigVersions } from '@/hooks/api/books/useConfigVersions/useConfigVersions'

import { Button } from '@/atoms/Button/Button'
import { IconButton } from '@/atoms/IconButton/IconButton'
import { Typography } from '@/atoms/Typography/Typography'

import { Menu } from '@/molecules/Menu/Menu'
import { TopBar } from '@/molecules/TopBar/TopBar'
import { ZoomControl } from '@/molecules/ZoomControl/ZoomControl'

import { editorHeaderMessages as messages } from './EditorHeader.messages'
import type { IEditorHeaderProps } from './EditorHeader.types'

import styles from './EditorHeader.module.scss'

export const EditorHeader = ({
  bookId,
  config,
  isSaveDisabled,
  latestVersion,
  onSave,
  onToolChange,
  page,
  tool,
  unit,
  version,
  zoom,
}: IEditorHeaderProps) => {
  const navigate = useNavigate()
  const { data: versions = [] } = useConfigVersions(bookId)
  const { next, previous } = findNeighbours(config.units, unit.number, page)

  const openPage = (position: typeof next) =>
    position &&
    void navigate({
      params: { bookId, unitNumber: String(position.unitNumber) },
      search: (current) => ({ ...current, page: position.page }),
      to: '/books/$bookId/edit/$unitNumber',
    })

  const tools = [
    { icon: 'cursor', label: messages.select, value: 'select' },
    { icon: 'box', label: messages.draw, value: 'draw' },
  ] as const

  return (
    <TopBar
      center={
        <>
          {tools.map(({ icon, label, value }) => (
            <Button
              key={value}
              aria-pressed={tool === value}
              icon={icon}
              variant={tool === value ? 'secondary' : 'quiet'}
              onClick={() => onToolChange(value)}
            >
              {label}
            </Button>
          ))}
          <ZoomControl
            zoom={zoom}
            onChange={(newZoom) =>
              void navigate({
                hash: true,
                hashScrollIntoView: false,
                params: { bookId, unitNumber: String(unit.number) },
                replace: true,
                search: (current) => ({ ...current, zoom: newZoom }),
                to: '/books/$bookId/edit/$unitNumber',
              })
            }
          />
        </>
      }
      left={
        <>
          <IconButton icon="left" label={messages.back} onClick={() => void navigate({ to: '/books' })} />
          <div className={styles.title}>
            <Typography as="h1" className={styles.line} variant="bodyMedium">
              {formatMessage(messages.title, { title: config.book.title })}
            </Typography>
            <Typography aria-live="polite" className={styles.line} color="muted" variant="small">
              {formatMessage(messages.page, { number: unit.number, page })}
            </Typography>
          </div>
          <div className={styles.pages}>
            <IconButton
              disabled={!previous}
              icon="left"
              label={messages.previousPage}
              onClick={() => openPage(previous)}
            />
            <IconButton disabled={!next} icon="right" label={messages.nextPage} onClick={() => openPage(next)} />
          </div>
        </>
      }
      right={
        <>
          <Menu
            id="config-versions"
            label={messages.versions}
            items={versions
              .toSorted((first, second) => second.version - first.version)
              .map((item) => ({
                label: formatMessage(messages.versionItem, {
                  date: formatDateTime(item.createdAt),
                  version: item.version,
                }),
                onSelect: () =>
                  void navigate({
                    params: { bookId, unitNumber: String(unit.number) },
                    search: { page, version: item.version === latestVersion ? undefined : item.version, zoom },
                    to: '/books/$bookId/edit/$unitNumber',
                  }),
              }))}
            renderTrigger={(triggerProps) => (
              <Button {...triggerProps} icon="history" variant="quiet">
                {formatMessage(messages.version, { version })}
              </Button>
            )}
          />
          <Button disabled={isSaveDisabled} onClick={onSave}>
            {formatMessage(messages.save, { version: latestVersion + 1 })}
          </Button>
        </>
      }
    />
  )
}
