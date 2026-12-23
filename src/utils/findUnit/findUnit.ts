import type { TApiBookConfig } from '@/api/api.types'
import type { TGetBookConfigResponse } from '@/api/books/books.api.types'

export const findUnit = (
  config: TApiBookConfig,
  unitFiles: TGetBookConfigResponse['unitFiles'],
  unitNumber: number,
) => {
  const unit = config.units.find(({ number }) => number === unitNumber)
  const unitFile = unitFiles.find(({ number }) => number === unitNumber)
  if (!unit || !unitFile) {
    throw new Error(`Unit ${unitNumber} is not in the config`)
  }
  return { unit, unitId: unitFile.unitId }
}
