import { useEffect } from 'react'

import { useLocation, useNavigate } from '@tanstack/react-router'

import { findUnit } from '@/utils/findUnit/findUnit'
import { toPageInUnit } from '@/utils/toPageInUnit/toPageInUnit'
import { toPageSize } from '@/utils/toPageSize/toPageSize'

import { useBookConfig } from '@/hooks/api/books/useBookConfig/useBookConfig'
import { useSavePosition } from '@/hooks/api/books/useSavePosition/useSavePosition'
import { useStackedOffsets } from '@/hooks/useStackedOffsets/useStackedOffsets'
import { useUnitExercises } from '@/hooks/useUnitExercises/useUnitExercises'
import { useUnitPdfPage } from '@/hooks/useUnitPdfPage/useUnitPdfPage'

import { PdfSheet } from '@/molecules/PdfSheet/PdfSheet'

import { ExerciseCard } from '@/organisms/ExerciseCard/ExerciseCard'
import { ExerciseSheet } from '@/organisms/ExerciseSheet/ExerciseSheet'
import { PdfDesk } from '@/organisms/PdfDesk/PdfDesk'
import { UnitHeader } from '@/organisms/UnitHeader/UnitHeader'
import { UnitSidebar } from '@/organisms/UnitSidebar/UnitSidebar'

import { WorkspaceLayout } from '@/templates/WorkspaceLayout/WorkspaceLayout'

import type { IUnitPageProps } from './UnitPage.types'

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

  const { isError, pdfPage, retry } = useUnitPdfPage(unitId, pageInUnit)

  const exercises = unit.exercises.filter((exercise) => exercise.page === pageInUnit)
  const activeExercise = exercises.find(({ id }) => id === activeId) ?? exercises[0]
  const { height } = toPageSize(pdfPage, zoom)
  const { container, offsets } = useStackedOffsets(
    exercises.map(({ fields, y }) => (y ?? fields[0]?.box.y ?? 0) * height),
  )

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

  useEffect(() => {
    savePosition({ page, unitNumber })
  }, [page, savePosition, unitNumber])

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
      <PdfDesk key={page} isError={isError} onRetry={retry}>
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
      </PdfDesk>
    </WorkspaceLayout>
  )
}
