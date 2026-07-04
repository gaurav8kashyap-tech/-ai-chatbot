import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'
import ChatInput from './ChatInput'
import { useChat } from '../hooks/useChat'

export default function ChatWindow() {
  const { messages, isLoading, error, send } = useChat()
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  return (
    <div className="mx-auto flex h-[600px] w-full max-w-lg flex-col rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-200 px-4 py-3">
        <h1 className="text-base font-semibold text-gray-800">AI Chatbot</h1>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 && (
          <p className="text-center text-sm text-gray-400">Say hello to start the conversation.</p>
        )}
        {messages.map((m, i) => (
          <MessageBubble key={i} role={m.role} content={m.content} />
        ))}
        {isLoading && (
          <MessageBubble role="assistant" content="Typing..." />
        )}
        {error && <p className="text-center text-sm text-red-500">{error}</p>}
        <div ref={bottomRef} />
      </div>

      <ChatInput onSend={send} disabled={isLoading} />
    </div>
  )
}