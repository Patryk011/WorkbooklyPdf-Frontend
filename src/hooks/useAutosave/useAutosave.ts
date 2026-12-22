import { useEffect, useEffectEvent, useRef, useState } from 'react'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { saveAnswers } from '@/api/generated/sdk.gen'

import { pendingAnswers, retryDelay, saveDelay } from './useAutosave.consts'
import type { TSaveStatus } from './useAutosave.types'

export const useAutosave = (bookId: string, unitNumber: number) => {
  const pendingKey = `${bookId}/${unitNumber}`

  const queryClient = useQueryClient()
  const { mutateAsync: save } = useMutation({
    mutationFn: (answers: Map<string, string>) =>
      saveAnswers({
        body: { answers: [...answers].map(([fieldId, value]) => ({ fieldId, value })) },
        // Lets the last save finish while the tab is closing.
        keepalive: true,
        path: { bookId },
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['books'], refetchType: 'none' }),
  })
  const saveTimeout = useRef<number>(undefined)
  const lastSave = useRef<Promise<void>>(Promise.resolve())
  const [status, setStatus] = useState<TSaveStatus>({ kind: 'idle' })

  const sendPending = async () => {
    const batch = pendingAnswers.get(pendingKey)
    if (!batch) {
      return
    }
    pendingAnswers.delete(pendingKey)
    setStatus({ kind: 'saving' })
    try {
      const { savedAt } = await save(batch)
      setStatus({ kind: 'saved', savedAt })
    } catch (error) {
      pendingAnswers.set(pendingKey, new Map([...batch, ...(pendingAnswers.get(pendingKey) ?? [])]))
      setStatus({ kind: 'error' })
      throw error
    }
  }

  const flush = () => {
    window.clearTimeout(saveTimeout.current)
    lastSave.current = lastSave.current.catch(() => undefined).then(sendPending)
    return lastSave.current
  }

  const flushInBackground = useEffectEvent(() => {
    flush().catch(() => undefined)
  })

  const queueAnswer = (fieldId: string, value: string) => {
    pendingAnswers.set(pendingKey, new Map(pendingAnswers.get(pendingKey)).set(fieldId, value))
    window.clearTimeout(saveTimeout.current)
    saveTimeout.current = window.setTimeout(() => void flush().catch(() => undefined), saveDelay)
  }

  useEffect(() => {
    if (status.kind !== 'error') {
      return
    }
    const retryTimeout = window.setTimeout(() => flushInBackground(), retryDelay)
    const warnBeforeUnload = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warnBeforeUnload)
    return () => {
      window.clearTimeout(retryTimeout)
      window.removeEventListener('beforeunload', warnBeforeUnload)
    }
  }, [status])

  useEffect(() => {
    const save = () => flushInBackground()
    save()
    window.addEventListener('pagehide', save)
    return () => {
      window.removeEventListener('pagehide', save)
      save()
    }
  }, [])

  return { flush, queueAnswer, status }
}
