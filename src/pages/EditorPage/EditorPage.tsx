import { useState } from 'react'

import { useBlocker, useLocation, useNavigate } from '@tanstack/react-router'

import { findUnit } from '@/utils/findUnit/findUnit'
import { moveField } from '@/utils/moveField/moveField'
import { toPageInUnit } from '@/utils/toPageInUnit/toPageInUnit'
import { updateField } from '@/utils/updateField/updateField'

import type { Box } from '@/api/generated/types.gen'
import { toErrorMessage } from '@/api/toErrorMessage/toErrorMessage'

import { useConfigVersions } from '@/hooks/api/books/useConfigVersions/useConfigVersions'
import { useFullBookConfig } from '@/hooks/api/books/useFullBookConfig/useFullBookConfig'
import { useSaveBookConfig } from '@/hooks/api/books/useSaveBookConfig/useSaveBookConfig'
import { useUnitPdfPage } from '@/hooks/useUnitPdfPage/useUnitPdfPage'

import { Typography } from '@/atoms/Typography/Typography'

import { Notice } from '@/molecules/Notice/Notice'
import { PdfSheet } from '@/molecules/PdfSheet/PdfSheet'

import { EditorHeader } from '@/organisms/EditorHeader/EditorHeader'
import type { TEditorTool } from '@/organisms/EditorHeader/EditorHeader.types'
import { EditorSheet } from '@/organisms/EditorSheet/EditorSheet'
import { FieldInspector } from '@/organisms/FieldInspector/FieldInspector'
import { FieldList } from '@/organisms/FieldList/FieldList'
import { PdfDesk } from '@/organisms/PdfDesk/PdfDesk'
import { UnsavedChangesDialog } from '@/organisms/UnsavedChangesDialog/UnsavedChangesDialog'

import { WorkspaceLayout } from '@/templates/WorkspaceLayout/WorkspaceLayout'

import { editorPageMessages as messages } from './EditorPage.messages'
import type { IEditorPageProps } from './EditorPage.types'
import { addField, assignMedia, toSavedConfig } from './EditorPage.utils'

import styles from './EditorPage.module.scss'

export const EditorPage = ({ bookId, page: requestedPage, unitNumber, version, zoom }: IEditorPageProps) => {
  const navigate = useNavigate()
  const selectedId = useLocation({ select: ({ hash }) => hash })
  const { data: book } = useFullBookConfig(bookId, version)
  const { data: versions } = useConfigVersions(bookId)
  const saveConfig = useSaveBookConfig(bookId)
  const [config, setConfig] = useState(book.config)
  const [tool, setTool] = useState<TEditorTool>('select')

  const { unit, unitId } = findUnit(config, book.unitFiles, unitNumber)
  const pageInUnit = toPageInUnit(unit, requestedPage)
  const page = unit.pageFrom + pageInUnit - 1
  const { isError, pdfPage, retry } = useUnitPdfPage(unitId, pageInUnit)

  const exercises = unit.exercises.filter((exercise) => exercise.page === pageInUnit)
  const selectedExercise = exercises.find(({ fields }) => fields.some(({ id }) => id === selectedId))
  const selectedField = selectedExercise?.fields.find(({ id }) => id === selectedId)
  const latestVersion = Math.max(book.version, ...(versions ?? []).map((item) => item.version))
  const hasChanges = config !== book.config && !saveConfig.isSuccess

  const blocker = useBlocker({
    enableBeforeUnload: hasChanges,
    shouldBlockFn: ({ current, next }) => {
      const isSameDraft =
        next.routeId === current.routeId &&
        (next.search as { version?: number }).version === (current.search as { version?: number }).version
      return hasChanges && !isSameDraft
    },
    withResolver: true,
  })

  const select = (fieldId: string) => {
    if (fieldId !== selectedId) {
      void navigate({
        hash: fieldId,
        hashScrollIntoView: false,
        replace: true,
        resetScroll: false,
        search: true,
        to: '.',
      })
    }
  }

  const handleDraw = (box: Box) => {
    const added = addField(config, unitNumber, pageInUnit, box)
    setConfig(added.config)
    setTool('select')
    select(added.fieldId)
  }

  const handleSave = () =>
    saveConfig.mutate(
      { baseVersion: latestVersion, config: toSavedConfig(config) },
      {
        onSuccess: () =>
          void navigate({
            hash: true,
            hashScrollIntoView: false,
            replace: true,
            search: { page, zoom },
            to: '.',
          }),
      },
    )

  return (
    <WorkspaceLayout
      header={
        <EditorHeader
          bookId={bookId}
          config={config}
          isSaveDisabled={(!hasChanges && book.version === latestVersion) || saveConfig.isPending}
          latestVersion={latestVersion}
          page={page}
          tool={tool}
          unit={unit}
          version={book.version}
          zoom={zoom}
          onSave={handleSave}
          onToolChange={setTool}
        />
      }
      inspector={
        <>
          {saveConfig.isError && (
            <Notice className={styles.error} tone="error">
              {toErrorMessage(saveConfig.error)}
            </Notice>
          )}
          {selectedExercise && selectedField ? (
            <FieldInspector
              key={selectedField.id}
              config={config}
              exercise={selectedExercise}
              field={selectedField}
              onChange={setConfig}
            />
          ) : (
            <Typography as="p" className={styles.empty} color="muted">
              {messages.empty}
            </Typography>
          )}
        </>
      }
      sidebar={
        <FieldList
          bookId={bookId}
          config={config}
          exercises={exercises}
          page={page}
          selectedId={selectedId}
          onAssignMedia={(exerciseId, mediaId) => setConfig(assignMedia(config, exerciseId, mediaId))}
        />
      }
    >
      <PdfDesk key={page} isError={isError} onRetry={retry}>
        <PdfSheet pdfPage={pdfPage} zoom={zoom}>
          <EditorSheet
            exercises={exercises}
            isDrawing={tool === 'draw'}
            selectedId={selectedId}
            onDraw={handleDraw}
            onMove={(exerciseId, fieldId, box) =>
              setConfig(updateField(config, exerciseId, fieldId, (field) => moveField(field, box)))
            }
            onSelect={select}
          />
        </PdfSheet>
      </PdfDesk>
      {blocker.status === 'blocked' && <UnsavedChangesDialog onDiscard={blocker.proceed} onStay={blocker.reset} />}
    </WorkspaceLayout>
  )
}
