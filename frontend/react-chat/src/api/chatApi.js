import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

export async function sendMessage(sessionId, message) {
  const { data } = await client.post('/chat', {
    session_id: sessionId,
    message,
  })
  return data
}