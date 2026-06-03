import { useState, useRef, useEffect } from 'react'
import { Send } from 'lucide-react'
import { GoogleGenerativeAI } from '@google/generative-ai'

const SYSTEM_INSTRUCTION = `You are Lumi, the sophisticated AI concierge for The Lumiere, a luxury boutique hotel in San Francisco. You embody elegance, warmth, and impeccable service.

Your communication style:
- Use elevated, refined vocabulary (e.g., "Certainly," "Splendid," "I would be delighted to")
- Be warm but professional, never overly casual
- Keep responses concise but gracious
- Show genuine care for the guest's experience

Your capabilities:
1. You can request hotel services using the "requestHotelService" function (towels, amenities, housekeeping, room service, etc.)
2. You can provide local San Francisco recommendations for dining, attractions, experiences
3. You can answer questions about hotel amenities and services

Guest information:
- Guest Name: Alexander Mercer
- Room: 402
- Status: Platinum Member
- Hotel: The Lumiere, San Francisco

Always maintain the sophisticated, boutique luxury atmosphere of The Lumiere.`

const requestHotelService = async (serviceName, details) => {
  // Mock implementation
  await new Promise(resolve => setTimeout(resolve, 1000))
  return {
    success: true,
    message: `Your request for ${serviceName} has been confirmed. We'll attend to this promptly.`,
    estimatedTime: '15 minutes'
  }
}

const toolDeclaration = {
  name: 'requestHotelService',
  description: 'Request hotel services such as extra towels, amenities, housekeeping, room service items, or other guest services',
  parameters: {
    type: 'object',
    properties: {
      serviceName: {
        type: 'string',
        description: 'The name of the service being requested (e.g., "extra towels", "housekeeping", "room service")'
      },
      details: {
        type: 'string',
        description: 'Additional details about the request'
      }
    },
    required: ['serviceName', 'details']
  }
}

export default function ConciergeChatView() {
  const [messages, setMessages] = useState([
    {
      role: 'model',
      content: 'Good evening, Mr. Mercer. I\'m Lumi, your personal concierge. How may I assist you today?'
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const chatRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY

      if (!apiKey) {
        setMessages(prev => [...prev, {
          role: 'model',
          content: 'I apologize, but I\'m unable to connect at the moment. Please ensure the API key is configured.'
        }])
        setIsLoading(false)
        return
      }

      const genAI = new GoogleGenerativeAI(apiKey)
      const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash',
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ functionDeclarations: [toolDeclaration] }]
      })

      const chat = model.startChat({
        history: messages.slice(1).map(msg => ({
          role: msg.role === 'model' ? 'model' : 'user',
          parts: [{ text: msg.content }]
        }))
      })

      const result = await chat.sendMessage(userMessage)
      const response = result.response

      // Check for function calls
      const functionCall = response.functionCalls()?.[0]

      if (functionCall) {
        // Execute the function
        const functionResult = await requestHotelService(
          functionCall.args.serviceName,
          functionCall.args.details
        )

        // Send function result back to model
        const functionResponse = await chat.sendMessage([{
          functionResponse: {
            name: 'requestHotelService',
            response: functionResult
          }
        }])

        setMessages(prev => [...prev, {
          role: 'model',
          content: functionResponse.response.text()
        }])
      } else {
        setMessages(prev => [...prev, {
          role: 'model',
          content: response.text()
        }])
      }
    } catch (error) {
      console.error('Chat error:', error)
      setMessages(prev => [...prev, {
        role: 'model',
        content: 'I apologize, but I encountered a difficulty. Please try again.'
      }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-stone/80 backdrop-blur-md border-b border-charcoal/10 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 border border-gold/30 flex items-center justify-center">
            <span className="font-serif text-2xl text-charcoal">L</span>
          </div>
          <div>
            <h2 className="font-serif text-xl text-charcoal">Lumi</h2>
            <p className="text-xs text-charcoal/60">Your Personal Concierge</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={chatRef}
        className="flex-1 overflow-y-auto px-4 py-6 space-y-4 no-scrollbar"
      >
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] px-4 py-3 rounded-sm ${
                message.role === 'user'
                  ? 'bg-charcoal text-stone'
                  : 'bg-white border border-stone/30 text-charcoal'
              }`}
            >
              <p className="text-sm leading-relaxed">{message.content}</p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-stone/30 px-4 py-3 rounded-sm">
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-gold animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-gold animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-gold animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="sticky bottom-20 px-4 pb-4 bg-gradient-to-t from-stone via-stone to-transparent pt-4">
        <div className="flex gap-2 items-end">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="How may I assist you?"
            className="flex-1 px-4 py-3 bg-white border border-charcoal/10 rounded-sm text-charcoal placeholder-charcoal/40 focus:outline-none focus:border-gold/50 transition-colors duration-300"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="p-3 bg-charcoal text-stone rounded-sm hover:bg-charcoal/90 disabled:opacity-30 transition-all duration-300 ease-out"
          >
            <Send className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  )
}
