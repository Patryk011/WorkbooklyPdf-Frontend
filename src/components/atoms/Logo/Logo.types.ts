export interface ILogoProps {
  messages?: {
    name?: string
  }
}

export type TLogoMessageTexts = Required<NonNullable<ILogoProps['messages']>>
