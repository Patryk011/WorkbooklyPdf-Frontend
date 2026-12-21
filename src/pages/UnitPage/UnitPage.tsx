import { useEffect } from 'react'

import { useLocation, useNavigate } from '@tanstack/react-router'

import { useBookConfig } from '@/hooks/api/books/useBookConfig/useBookConfig'
import { useSavePosition } from '@/hooks/api/books/useSavePosition/useSavePosition'
import { useUnitPdf } from '@/hooks/api/books/useUnitPdf/useUnitPdf'
import { usePdfDocument } from '@/hooks/usePdfDocument/usePdfDocument'
import { usePdfPage } from '@/hooks/usePdfPage/usePdfPage'
import { useStackedOffsets } from '@/hooks/useStackedOffsets/useStackedOffsets'
import { useUnitExercises } from '@/hooks/useUnitExercises/useUnitExercises'

import { Button } from '@/atoms/Button/Button'

import { Notice } from '@/molecules/Notice/Notice'
import { PdfSheet } from '@/molecules/PdfSheet/PdfSheet'
import { toPageSize } from '@/molecules/PdfSheet/PdfSheet.utils'

import { ExerciseCard } from '@/organisms/ExerciseCard/ExerciseCard'
import { ExerciseSheet } from '@/organisms/ExerciseSheet/ExerciseSheet'
import { UnitHeader } from '@/organisms/UnitHeader/UnitHeader'
import { UnitSidebar } from '@/organisms/UnitSidebar/UnitSidebar'

import { WorkspaceLayout } from '@/templates/WorkspaceLayout/WorkspaceLayout'

import { unitPageMessages as messages } from './UnitPage.messages'
import type { IUnitPageProps } from './UnitPage.types'
import { findUnit, toPageInUnit } from './UnitPage.utils'

import styles from './UnitPage.module.scss'

export const UnitPage = ({ bookId, page: requestedPage, unitNumber, zoom }: IUnitPageProps) => {
  const navigate = useNavigate()
  const activeId = useLocation({ select: ({ hash }) => hash })
  const { data: book } = useBookConfig(bookId)
  const { mutate: savePosition } = useSavePosition(bookId)
  const { answers, changeAnswer, checks, retryExercise, saveChanges, saveStatus } = useUnitExercises(bookId, unitNumber)

  const { config, mediaFiles, unitFiles } = book
  const { unit, unitId } = findUnit(config, unitFiles, unitNumber)
  const pageInUnit = toPageInUnit(unit, requestedPage)
  const page = unit.pageFrom + pageInUnit - 1

  const unitPdf = useUnitPdf(unitId)
  const { error: documentError, pdfDocument } = usePdfDocument(unitPdf.data)
  const pdfPage = usePdfPage(pdfDocument, pageInUnit)

  const exercises = unit.exercises.filter((exercise) => exercise.page === pageInUnit)
  const activeExercise = exercises.find(({ id }) => id === activeId) ?? exercises[0]
  const { height } = toPageSize(pdfPage, zoom)
  const { container, offsets } = useStackedOffsets(
    exercises.map(({ fields, y }) => (y ?? fields[0]?.box.y ?? 0) * height),
  )

  useEffect(() => {
    savePosition({ page, unitNumber })
  }, [page, savePosition, unitNumber])

  const activate = (exerciseId: string) => {
    if (exerciseId !== activeExercise?.id) {
      void navigate({
        hash: exerciseId,
        hashScrollIntoView: false,
        replace: true,
        resetScroll: false,
        search: true,
        to: '.',
      })
    }
  }

  return (
    <WorkspaceLayout
      header={
        <UnitHeader bookId={bookId} config={config} page={page} saveStatus={saveStatus} unit={unit} zoom={zoom} />
      }
      sidebar={
        <UnitSidebar
          activeExerciseId={activeExercise?.id}
          answers={answers}
          bookId={bookId}
          checks={checks}
          config={config}
          unit={unit}
        />
      }
    >
      <div key={page} className={styles.desk}>
        {unitPdf.isError || documentError ? (
          <div className={styles.error}>
            <Notice tone="error">{messages.pdfError}</Notice>
            <Button variant="secondary" onClick={() => void unitPdf.refetch()}>
              {messages.retry}
            </Button>
          </div>
        ) : (
          <div className={styles.content}>
            <PdfSheet pdfPage={pdfPage} zoom={zoom}>
              <ExerciseSheet
                answers={answers}
                checks={checks}
                exercises={exercises}
                onActivate={activate}
                onAnswer={changeAnswer}
              />
            </PdfSheet>
            <div ref={container} className={styles.cards}>
              {exercises.map((exercise, index) => (
                <ExerciseCard
                  key={exercise.id}
                  answers={answers}
                  bookId={bookId}
                  check={checks.get(exercise.id)}
                  exercise={exercise}
                  isActive={exercise.id === activeExercise?.id}
                  media={config.media}
                  mediaFiles={mediaFiles}
                  saveChanges={saveChanges}
                  top={offsets[index] ?? 0}
                  unitNumber={unitNumber}
                  onRetry={() => retryExercise(exercise.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </WorkspaceLayout>
  )
}
