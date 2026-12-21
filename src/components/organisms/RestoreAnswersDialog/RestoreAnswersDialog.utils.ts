import { ImportAnswersBody } from '@/api/generated/schemas.zod'

export const parseBackup = (text: string) => {
  try {
    return ImportAnswersBody.safeParse(JSON.parse(text)).data ?? null
  } catch {
    return null
  }
}
