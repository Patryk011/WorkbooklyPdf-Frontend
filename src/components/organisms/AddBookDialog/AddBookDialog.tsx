import { useRef, useState } from 'react'

import { formatFileSize } from '@/utils/formatFileSize/formatFileSize'
import { formatMessage } from '@/utils/formatMessage/formatMessage'
import { pluralize } from '@/utils/pluralize/pluralize'

import { toErrorMessage } from '@/api/toErrorMessage/toErrorMessage'

import { useCreateBook } from '@/hooks/api/books/useCreateBook/useCreateBook'

import { Button } from '@/atoms/Button/Button'

import { Dialog } from '@/molecules/Dialog/Dialog'
import { DropZone } from '@/molecules/DropZone/DropZone'
import { Notice } from '@/molecules/Notice/Notice'

import { addBookDialogForms as forms, addBookDialogMessages as messages } from './AddBookDialog.messages'
import type { IAddBookDialogProps, IAddBookFiles, TConfigResult } from './AddBookDialog.types'
import { addFiles, compareWithConfig, countFields, parseConfig, sentPart, totalSize } from './AddBookDialog.utils'
import { AddBookFile } from './AddBookFile/AddBookFile'

import styles from './AddBookDialog.module.scss'

export const AddBookDialog = ({ id, onClose }: IAddBookDialogProps) => {
  const createBook = useCreateBook()
  const upload = useRef<AbortController>(null)
  const [files, setFiles] = useState<IAddBookFiles>({ config: null, media: [], units: [] })
  const [configResult, setConfigResult] = useState<null | TConfigResult>(null)
  const [sentBytes, setSentBytes] = useState(0)

  const { isPending: isUploading } = createBook
  const config = configResult?.config
  const comparison = config && compareWithConfig(config, files)
  const missingNames = comparison ? [...comparison.missingUnits, ...comparison.missingMedia] : []
  const unknownFiles = comparison?.unknownFiles ?? []

  const unitsSize = totalSize(files.units)
  const mediaSize = totalSize(files.media)
  const videoCount = files.media.filter(({ name }) => /\.(mp4|webm)$/i.test(name)).length

  const handleFiles = async (added: Array<File>) => {
    createBook.reset()
    const nextFiles = addFiles(files, added)
    setFiles(nextFiles)
    if (nextFiles.config && nextFiles.config !== files.config) {
      setConfigResult(parseConfig(await nextFiles.config.text()))
    }
  }

  const handleClose = () => {
    upload.current?.abort()
    onClose()
  }

  const handleSubmit = () => {
    if (!files.config) {
      return
    }
    upload.current = new AbortController()
    setSentBytes(0)
    createBook.mutate(
      {
        config: files.config,
        files: [...files.units, ...files.media].filter((file) => !unknownFiles.includes(file)),
        onProgress: setSentBytes,
        signal: upload.current.signal,
      },
      { onSuccess: onClose },
    )
  }

  const describeGroup = (size: number, offset: number, missingCount: number) => {
    if (isUploading) {
      const sent = sentPart(sentBytes, offset, size)
      const isSent = sent === size
      return {
        hint: isSent
          ? formatFileSize(size)
          : formatMessage(messages.sent, { sent: formatFileSize(sent), size: formatFileSize(size) }),
        tag: isSent ? messages.readyTag : `${Math.floor((sent / size) * 100)}%`,
        tone: isSent ? ('good' as const) : ('info' as const),
      }
    }
    return {
      hint: formatFileSize(size),
      tag: missingCount ? formatMessage(messages.missingTag, { count: missingCount }) : messages.readyTag,
      tone: missingCount ? ('bad' as const) : ('good' as const),
    }
  }

  const describeConfig = () => {
    if (config) {
      const { needsReview, total } = countFields(config)
      return {
        hint: formatMessage(messages.configSummary, { fields: pluralize(total, forms.fields), needsReview }),
        tag: messages.configValidTag,
        tone: 'good' as const,
      }
    }
    return {
      hint: configResult?.invalidPath
        ? formatMessage(messages.configInvalidPath, { path: configResult.invalidPath })
        : messages.configInvalid,
      tag: messages.configInvalidTag,
      tone: 'bad' as const,
    }
  }

  return (
    <Dialog id={id} title={messages.title} width={640} onClose={handleClose}>
      <DropZone
        accept=".pdf,.json,audio/*,video/mp4,video/webm"
        disabled={isUploading}
        hint={messages.dropHint}
        id={`${id}-files`}
        label={messages.dropLabel}
        multiple
        onFiles={(added) => void handleFiles(added)}
      />

      {(files.units.length > 0 || files.media.length > 0 || configResult) && (
        <ul className={styles.files}>
          {files.units.length > 0 && (
            <AddBookFile
              {...describeGroup(unitsSize, 0, comparison?.missingUnits.length ?? 0)}
              icon="file"
              isLocked={isUploading}
              removeLabel={messages.removeUnits}
              name={formatMessage(files.units.length > 1 ? messages.unitsRange : messages.unitsSingle, {
                first: files.units[0]?.name ?? '',
                last: files.units.at(-1)?.name ?? '',
                units: pluralize(files.units.length, forms.units),
              })}
              onRemove={() => setFiles({ ...files, units: [] })}
            />
          )}
          {files.media.length > 0 && (
            <AddBookFile
              {...describeGroup(mediaSize, unitsSize, comparison?.missingMedia.length ?? 0)}
              icon="audio"
              isLocked={isUploading}
              removeLabel={messages.removeMedia}
              name={formatMessage(messages.mediaSummary, {
                audio: pluralize(files.media.length - videoCount, forms.audio),
                video: videoCount,
              })}
              onRemove={() => setFiles({ ...files, media: [] })}
            />
          )}
          {files.config && configResult && (
            <AddBookFile
              {...describeConfig()}
              icon="file"
              isLocked={isUploading}
              name={files.config.name}
              removeLabel={messages.removeConfig}
              onRemove={() => {
                setFiles({ ...files, config: null })
                setConfigResult(null)
              }}
            />
          )}
        </ul>
      )}

      {missingNames.length > 0 && (
        <Notice tone="error">{formatMessage(messages.missingFiles, { names: missingNames.join(', ') })}</Notice>
      )}
      {unknownFiles.length > 0 && (
        <Notice tone="warning">
          {formatMessage(messages.unknownFiles, { names: unknownFiles.map(({ name }) => name).join(', ') })}
        </Notice>
      )}
      {!!comparison?.unassignedMedia && (
        <Notice tone="warning">
          {formatMessage(messages.unassignedMedia, {
            media: pluralize(comparison.unassignedMedia, forms.unassignedMedia),
          })}
        </Notice>
      )}
      {createBook.isError && <Notice tone="error">{toErrorMessage(createBook.error)}</Notice>}

      <div className={styles.actions}>
        <Button variant="secondary" onClick={handleClose}>
          {messages.cancel}
        </Button>
        <Button disabled={isUploading || !config || missingNames.length > 0} onClick={handleSubmit}>
          {messages.submit}
        </Button>
      </div>
    </Dialog>
  )
}
