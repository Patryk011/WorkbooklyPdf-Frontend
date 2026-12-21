export interface IExplanationMessages {
  messages?: {
    toggle?: string
  }
}

export type TExplanationMessageTexts = Required<NonNullable<IExplanationMessages['messages']>>

export interface IExplanationProps extends IExplanationMessages {
  id: string
  text: string
}
