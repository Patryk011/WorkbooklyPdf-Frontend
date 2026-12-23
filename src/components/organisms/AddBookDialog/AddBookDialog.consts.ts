import { z } from 'zod'

import type { TApiBookConfig, TApiConfigMedia, TApiFieldType } from '@/api/api.types'

const fieldTypes: { [Type in TApiFieldType]: Type } = {
  alternative: 'alternative',
  choice: 'choice',
  match: 'match',
  open: 'open',
  text: 'text',
}
const mediaTypes: { [Type in TApiConfigMedia['type']]: Type } = { audio: 'audio', video: 'video' }

const nameSchema = z.string().min(1)
const pageSchema = z.int().min(1)
const fractionSchema = z.number().min(0).max(1)
const boxSchema = z.object({ h: fractionSchema, w: fractionSchema, x: fractionSchema, y: fractionSchema })

const fieldSchema = z.object({
  answers: z.array(z.string()).optional(),
  box: boxSchema,
  caseSensitive: z.boolean().optional(),
  explanation: z.string().optional(),
  explanationNeedsReview: z.boolean().optional(),
  id: nameSchema,
  needsReview: z.boolean().optional(),
  options: z.array(z.object({ box: boxSchema.optional(), text: z.string().optional(), value: nameSchema })).optional(),
  type: z.enum(fieldTypes),
})

const exerciseSchema = z.object({
  explanation: z.string().optional(),
  explanationNeedsReview: z.boolean().optional(),
  fields: z.array(fieldSchema),
  id: nameSchema,
  instruction: z.string(),
  label: nameSchema,
  mediaIds: z.array(z.string()).optional(),
  page: pageSchema,
  y: fractionSchema.optional(),
})

export const bookConfigSchema: z.ZodType<TApiBookConfig> = z.object({
  book: z.object({ demo: z.boolean().optional(), edition: z.string().optional(), title: nameSchema }),
  media: z.array(z.object({ file: nameSchema, id: nameSchema, label: nameSchema, type: z.enum(mediaTypes) })),
  schemaVersion: z.literal(1),
  units: z
    .array(
      z.object({
        exercises: z.array(exerciseSchema),
        file: nameSchema,
        number: pageSchema,
        pageFrom: pageSchema,
        pageTo: pageSchema,
        title: nameSchema,
      }),
    )
    .min(1),
})
