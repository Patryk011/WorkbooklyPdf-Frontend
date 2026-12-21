export interface ILoginFormProps {
  id: string
  onPasswordAccepted: (isTotpRequired: boolean) => void
}
