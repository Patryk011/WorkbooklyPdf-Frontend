import type { TSaveStatus } from '@/hooks/useAutosave/useAutosave.types'

export interface ISaveStatusMessages {
  messages?: {
    error?: string
    saved?: string
    saving?: string
  }
}

export type TSaveStatusMessageTexts = Required<NonNullable<ISaveStatusMessages['messages']>>

export interface ISaveStatusProps extends ISaveStatusMessages {
  status: TSaveStatus
}
