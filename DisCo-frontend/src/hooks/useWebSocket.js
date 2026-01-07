import { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'

export const useWebSocket = () => {
  const { token, isAuthenticated } = useSelector(state => state.auth)
  const socketRef = useRef(null)

  useEffect(() => {
    if (!isAuthenticated || !token) return

    const wsUrl = `ws://localhost:8080/ws?token=${token}`
    socketRef.current = new WebSocket(wsUrl)

    socketRef.current.onopen = () => {
      console.log('WebSocket connected')
    }

    socketRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data)
      console.log('WebSocket message:', data)
      // Handle incoming messages
    }

    socketRef.current.onclose = () => {
      console.log('WebSocket disconnected')
    }

    socketRef.current.onerror = (error) => {
      console.error('WebSocket error:', error)
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.close()
      }
    }
  }, [isAuthenticated, token])

  const sendMessage = (type, data) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify({ type, data }))
    }
  }

  return { sendMessage }
}