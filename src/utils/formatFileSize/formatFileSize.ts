import { formatUnit } from './formatFileSize.utils'

export const formatFileSize = (bytes: number) => {
  if (bytes < 1_000_000) {
    return formatUnit(bytes / 1000, 'kilobyte')
  }
  return formatUnit(bytes / 1_000_000, 'megabyte')
}
