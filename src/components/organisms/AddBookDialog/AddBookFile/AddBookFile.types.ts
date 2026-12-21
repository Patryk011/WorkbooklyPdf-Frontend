import type { TIconName } from '@/atoms/Icon/Icon.types'
import type { ITagProps } from '@/atoms/Tag/Tag.types'

export interface IAddBookFileProps {
  hint: string
  icon: TIconName
  isLocked: boolean
  name: string
  removeLabel: string
  tag: string
  tone: ITagProps['tone']
  onRemove: () => void
}
