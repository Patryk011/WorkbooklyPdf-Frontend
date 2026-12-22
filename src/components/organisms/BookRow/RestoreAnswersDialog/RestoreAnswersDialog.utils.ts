import { answersBackupSchema } from './RestoreAnswersDialog.consts'

export const parseBackup = (text: string) => {
  try {
    return answersBackupSchema.safeParse(JSON.parse(text)).data ?? null
  } catch {
    return null
  }
}
