import type { ReactNode } from 'react'

export interface IDialogMessages {
  messages?: {
    close?: string
  }
}

export type TDialogMessageTexts = Required<NonNullable<IDialogMessages['messages']>>

export interface IDialogProps extends IDialogMessages {
  children: ReactNode
  id: string
  title: string
  width?: number
  onClose: () => void
}
