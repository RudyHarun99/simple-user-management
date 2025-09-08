import { useEffect, useState } from 'react'

export function useTemporaryMessage(timeoutMs = 2500) {
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    if (!message) return
    const id = setTimeout(() => setMessage(null), timeoutMs)
    return () => clearTimeout(id)
  }, [message, timeoutMs])

  return { message, setMessage }
}
