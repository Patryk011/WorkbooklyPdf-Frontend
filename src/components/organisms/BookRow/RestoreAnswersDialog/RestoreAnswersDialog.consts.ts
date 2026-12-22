import { z } from 'zod'

import type { TApiAnswersBackup } from '@/api/api.types'

export const answersBackupSchema: z.ZodType<TApiAnswersBackup> = z.object({
  answers: z.array(
    z.object({ fieldId: z.string().min(1), isCorrect: z.boolean().nullable(), value: z.string().max(10_000) }),
  ),
  bookTitle: z.string(),
  checks: z.array(
    z.object({
      checkedAt: z.iso.datetime(),
      exerciseId: z.string().min(1),
      maxScore: z.int().min(0),
      score: z.int().min(0),
    }),
  ),
  exportedAt: z.iso.datetime(),
  schemaVersion: z.int(),
})
