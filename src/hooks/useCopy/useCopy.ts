import { useState } from 'react'

export const useCopy = (text: string) => {
  const [isCopied, setIsCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(text)
    setIsCopied(true)
  }

  return { copy, isCopied }
}
