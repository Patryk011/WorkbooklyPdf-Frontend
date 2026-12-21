import { createContext } from 'react'

import type { IOverlayContext } from '@/providers/OverlayProvider/OverlayProvider.types'

export const DropdownContext = createContext<IOverlayContext | null>(null)
