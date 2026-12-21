import { OverlayProvider } from '@/providers/OverlayProvider/OverlayProvider'

import { ModalContext } from './ModalProvider.consts'
import type { IModalProviderProps } from './ModalProvider.types'

import styles from './ModalProvider.module.scss'

export const ModalProvider = ({ children }: IModalProviderProps) => (
  <OverlayProvider context={ModalContext} layerClassName={styles.layer}>
    {children}
  </OverlayProvider>
)
