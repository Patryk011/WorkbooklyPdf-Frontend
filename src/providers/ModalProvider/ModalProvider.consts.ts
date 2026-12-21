import { createContext } from 'react'

import type { IOverlayContext } from '@/providers/OverlayProvider/OverlayProvider.types'

export const ModalContext = createContext<IOverlayContext | null>(null)
