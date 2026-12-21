import { OverlayProvider } from '@/providers/OverlayProvider/OverlayProvider'

import { DropdownContext } from './DropdownProvider.consts'
import type { IDropdownProviderProps } from './DropdownProvider.types'

import styles from './DropdownProvider.module.scss'

export const DropdownProvider = ({ children }: IDropdownProviderProps) => (
  <OverlayProvider context={DropdownContext} layerClassName={styles.layer}>
    {children}
  </OverlayProvider>
)
