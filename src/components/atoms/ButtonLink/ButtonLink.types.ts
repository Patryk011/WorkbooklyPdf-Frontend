import type { AnchorHTMLAttributes, Ref } from 'react'

export interface IAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  ref?: Ref<HTMLAnchorElement>
}
