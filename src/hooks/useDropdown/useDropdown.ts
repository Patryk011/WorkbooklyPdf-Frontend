import { useEffect, useEffectEvent, useRef } from 'react'

import { useAnchoredPosition } from '@/hooks/useAnchoredPosition/useAnchoredPosition'
import { useOverlay } from '@/hooks/useOverlay/useOverlay'

import { DropdownContext } from '@/providers/DropdownProvider/DropdownProvider.consts'

import { measureDropdown } from './useDropdown.utils'

export const useDropdown = <TAnchor extends HTMLElement, TPanel extends HTMLElement>(id: string) => {
  const anchor = useRef<TAnchor>(null)
  const panel = useRef<TPanel>(null)

  const { close, isOpen, layer, open } = useOverlay(DropdownContext, id, 'DropdownProvider')
  const position = useAnchoredPosition({ anchor, isOpen, measure: measureDropdown, panel })

  const closeOnOutsidePointerDown = useEffectEvent(({ target }: PointerEvent) => {
    if (target instanceof Node && !anchor.current?.contains(target) && !panel.current?.contains(target)) {
      close()
    }
  })

  useEffect(() => {
    if (!isOpen) {
      return
    }
    const listeners = new AbortController()
    document.addEventListener('pointerdown', (event) => closeOnOutsidePointerDown(event), {
      signal: listeners.signal,
    })
    return () => listeners.abort()
  }, [isOpen])

  return { anchor, close, isOpen, layer, open, panel, position }
}
