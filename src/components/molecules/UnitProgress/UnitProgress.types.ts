export interface IUnitProgressMessages {
  messages?: {
    label?: string
    unit?: string
  }
}

export type TUnitProgressMessageTexts = Required<NonNullable<IUnitProgressMessages['messages']>>

export interface IUnitProgressItem {
  answered: number
  number: number
  total: number
}

export interface IUnitProgressProps extends IUnitProgressMessages {
  units: ReadonlyArray<IUnitProgressItem>
}
