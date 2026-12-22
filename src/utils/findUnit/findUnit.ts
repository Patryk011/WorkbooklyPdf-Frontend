import type { BookConfig, BookConfigResponse } from '@/api/generated/types.gen'

export const findUnit = (config: BookConfig, unitFiles: BookConfigResponse['unitFiles'], unitNumber: number) => {
  const unit = config.units.find(({ number }) => number === unitNumber)
  const unitFile = unitFiles.find(({ number }) => number === unitNumber)
  if (!unit || !unitFile) {
    throw new Error(`Unit ${unitNumber} is not in the config`)
  }
  return { unit, unitId: unitFile.unitId }
}
