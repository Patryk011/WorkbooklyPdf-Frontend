import { zAnswersBackup } from '@/api/generated/zod.gen'

export const parseBackup = (text: string) => {
  try {
    return zAnswersBackup.safeParse(JSON.parse(text)).data ?? null
  } catch {
    return null
  }
}
