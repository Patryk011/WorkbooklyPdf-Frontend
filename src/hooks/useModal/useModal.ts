import { useOverlay } from '@/hooks/useOverlay/useOverlay'

import { ModalContext } from '@/providers/ModalProvider/ModalProvider.consts'

export const useModal = (id: string) => useOverlay(ModalContext, id, 'ModalProvider')
