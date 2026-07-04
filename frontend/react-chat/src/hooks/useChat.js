import { useState, useCallback, useRef } from 'react'
import { sendMessage } from '../api/chatApi'

function makeSessionId() {
  return crypto.randomUUID()
}

export function useChat() {
  const sessionId = useRef(makeSessionId())
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const send = useCallback(async (text) => {
    const trimmed = text.trim()
    if (!trimmed) return

    setMessages((prev) => [...prev, { role: 'user', content: trimmed }])
    setIsLoading(true)
    setError(null)

    try {
      const reply = await sendMessage(sessionId.current, trimmed)
      setMessages((prev) => [...prev, { role: 'assistant', content: reply.response }])
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  return { messages, isLoading, error, send }
}