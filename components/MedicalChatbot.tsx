'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Send, 
  Bot, 
  User, 
  Stethoscope, 
  AlertTriangle, 
  Heart, 
  Pill, 
  Calendar,
  Phone,
  MapPin,
  Clock,
  Shield,
  MessageSquare,
  RotateCcw
} from 'lucide-react'
import toast from 'react-hot-toast'

interface ChatMessage {
  id: string
  text: string
  timestamp: Date
  isUser: boolean
  type?: 'info' | 'warning' | 'emergency' | 'suggestion'
}

interface QuickAction {
  id: string
  label: string
  message: string
  icon: any
  color: string
}

export default function MedicalChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isOnline, setIsOnline] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const quickActions: QuickAction[] = [
    {
      id: 'symptoms',
      label: 'Check Symptoms',
      message: 'I have some symptoms I\'d like to discuss',
      icon: Stethoscope,
      color: 'text-blue-600'
    },
    {
      id: 'medication',
      label: 'Medication Help',
      message: 'I need help with my medication',
      icon: Pill,
      color: 'text-green-600'
    },
    {
      id: 'appointment',
      label: 'Book Appointment',
      message: 'I need to schedule an appointment',
      icon: Calendar,
      color: 'text-purple-600'
    },
    {
      id: 'emergency',
      label: 'Emergency Help',
      message: 'I think I need emergency medical attention',
      icon: AlertTriangle,
      color: 'text-red-600'
    },
    {
      id: 'general',
      label: 'General Health',
      message: 'I have general health questions',
      icon: Heart,
      color: 'text-blue-600'
    },
    {
      id: 'location',
      label: 'Find Doctor',
      message: 'Help me find a doctor near me',
      icon: MapPin,
      color: 'text-orange-600'
    }
  ]

  useEffect(() => {
    // Add welcome message
    if (messages.length === 0) {
      const welcomeMessage: ChatMessage = {
        id: 'welcome',
        text: 'Hello! I\'m your AI medical assistant. I can help you with health questions, medication guidance, symptom checking, and finding healthcare providers. How can I assist you today?',
        timestamp: new Date(),
        isUser: false,
        type: 'info'
      }
      setMessages([welcomeMessage])
    }
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const generateAIResponse = async (userInput: string): Promise<ChatMessage> => {
    const input = userInput.toLowerCase()
    
    // Enhanced medical responses with realistic dummy data
    const medicalDatabase = {
      emergency: [
        '🚨 EMERGENCY ALERT: If you\'re experiencing a medical emergency, please call 911 or go to the nearest emergency room immediately. This AI assistant cannot provide emergency medical care.',
        'For life-threatening symptoms like chest pain, difficulty breathing, or severe bleeding, call emergency services right away. Your safety is the top priority.',
        'If you\'re experiencing severe symptoms that could be life-threatening, please seek immediate medical attention. Don\'t wait for AI responses in emergencies.'
      ],
      medication: [
        'I can help with medication questions. Always take medications as prescribed by your doctor. Common side effects to watch for include nausea, dizziness, or allergic reactions.',
        'For medication guidance, follow your doctor\'s instructions carefully. Never stop medication suddenly without consulting your healthcare provider first.',
        'If you experience severe side effects like difficulty breathing, swelling, or severe allergic reactions, contact your doctor immediately or go to the emergency room.',
        'Keep a medication log including what you take, when you take it, and any side effects you notice. This helps your doctor adjust your treatment plan.'
      ],
      symptoms: [
        'I understand you\'re experiencing symptoms. While I can provide general health information, I cannot diagnose medical conditions. Please consult with a healthcare provider for proper evaluation.',
        'For symptom assessment, it\'s best to speak with a medical professional. They can provide proper examination and diagnosis. Would you like help finding a doctor near you?',
        'If your symptoms are severe or worsening, please seek immediate medical attention. For non-emergency symptoms, consider scheduling an appointment with your primary care physician.',
        'Keep track of your symptoms including when they started, their severity, and any triggers. This information will be helpful for your doctor\'s visit.'
      ],
      pain: [
        'Pain management is important for your quality of life. If you\'re experiencing severe pain, please contact your healthcare provider immediately.',
        'For chronic pain, consider keeping a pain diary to track patterns and triggers. This can help your doctor develop an effective treatment plan.',
        'Pain that persists or worsens should be evaluated by a medical professional. Don\'t ignore persistent pain as it could indicate an underlying condition.',
        'For acute pain, rest, ice, compression, and elevation (RICE) may help, but always consult your doctor for proper pain management strategies.'
      ],
      appointment: [
        'I can help you find healthcare providers in your area. Please provide your location or zip code, and I\'ll search for nearby doctors, clinics, and medical facilities.',
        'For appointment scheduling, contact your doctor\'s office directly. Most offices offer online scheduling or can accommodate urgent visits.',
        'Remember to bring your insurance card, ID, and a list of current medications to your appointment. Arrive 15 minutes early for paperwork.',
        'If you need to cancel or reschedule an appointment, call at least 24 hours in advance to avoid cancellation fees.'
      ],
      general: [
        'I\'m here to help with your health questions. Remember, I can provide general health information, but always consult with healthcare professionals for medical advice.',
        'For personalized medical advice, it\'s important to speak with your doctor. I can help you understand general health concepts and guide you to appropriate resources.',
        'Your health is important. If you have specific medical concerns, please schedule an appointment with a healthcare provider for proper evaluation and treatment.',
        'I can assist with medication guidance, symptom checking, appointment scheduling, and finding healthcare providers. How else can I help you today?'
      ]
    }
    
    // Enhanced keyword matching with more realistic responses
    if (input.includes('emergency') || input.includes('urgent') || input.includes('911') || input.includes('chest pain') || input.includes('can\'t breathe')) {
      return {
        id: Date.now().toString(),
        text: medicalDatabase.emergency[Math.floor(Math.random() * medicalDatabase.emergency.length)],
        timestamp: new Date(),
        isUser: false,
        type: 'emergency'
      }
    } else if (input.includes('medication') || input.includes('medicine') || input.includes('pill') || input.includes('drug') || input.includes('prescription')) {
      return {
        id: Date.now().toString(),
        text: medicalDatabase.medication[Math.floor(Math.random() * medicalDatabase.medication.length)],
        timestamp: new Date(),
        isUser: false,
        type: 'info'
      }
    } else if (input.includes('symptom') || input.includes('sick') || input.includes('ill') || input.includes('fever') || input.includes('nausea')) {
      return {
        id: Date.now().toString(),
        text: medicalDatabase.symptoms[Math.floor(Math.random() * medicalDatabase.symptoms.length)],
        timestamp: new Date(),
        isUser: false,
        type: 'warning'
      }
    } else if (input.includes('pain') || input.includes('hurt') || input.includes('ache') || input.includes('sore')) {
      return {
        id: Date.now().toString(),
        text: medicalDatabase.pain[Math.floor(Math.random() * medicalDatabase.pain.length)],
        timestamp: new Date(),
        isUser: false,
        type: 'info'
      }
    } else if (input.includes('appointment') || input.includes('schedule') || input.includes('book') || input.includes('doctor') || input.includes('visit')) {
      return {
        id: Date.now().toString(),
        text: medicalDatabase.appointment[Math.floor(Math.random() * medicalDatabase.appointment.length)],
        timestamp: new Date(),
        isUser: false,
        type: 'info'
      }
    } else if (input.includes('hello') || input.includes('hi') || input.includes('help')) {
      return {
        id: Date.now().toString(),
        text: 'Hello! I\'m your AI medical assistant. I can help with medication questions, symptom guidance, appointment scheduling, and finding healthcare providers. How can I assist you today?',
        timestamp: new Date(),
        isUser: false,
        type: 'info'
      }
    }
    
    return {
      id: Date.now().toString(),
      text: medicalDatabase.general[Math.floor(Math.random() * medicalDatabase.general.length)],
      timestamp: new Date(),
      isUser: false,
      type: 'info'
    }
  }

  const handleSendMessage = async () => {
    if (!inputText.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputText.trim(),
      timestamp: new Date(),
      isUser: true
    }

    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsTyping(true)

    try {
      const aiResponse = await generateAIResponse(inputText)
      
      // Simulate typing delay
      setTimeout(() => {
        setMessages(prev => [...prev, aiResponse])
        setIsTyping(false)
      }, 1500)
    } catch (error) {
      setIsTyping(false)
      toast.error('Failed to get response. Please try again.')
    }
  }

  const handleQuickAction = (action: QuickAction) => {
    setInputText(action.message)
    handleSendMessage()
  }

  const clearChat = () => {
    setMessages([])
    toast.success('Chat cleared')
  }

  const getMessageIcon = (type?: string) => {
    switch (type) {
      case 'emergency':
        return <AlertTriangle className="h-5 w-5 text-red-500" />
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />
      case 'info':
        return <Shield className="h-5 w-5 text-blue-500" />
      default:
        return <Bot className="h-5 w-5 text-primary-600" />
    }
  }

  const getMessageStyle = (message: ChatMessage) => {
    if (message.isUser) {
      return 'bg-blue-500 text-white'
    }
    
    switch (message.type) {
      case 'emergency':
        return 'bg-red-50 border-red-200 text-red-800'
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800'
      case 'info':
        return 'bg-blue-50 border-blue-200 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-900'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-full mb-4"
        >
          <Stethoscope className="h-8 w-8 text-white" />
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">AI Medical Assistant</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Get instant medical guidance, symptom checking, and healthcare provider recommendations
        </p>
        <div className="flex items-center justify-center space-x-2 mt-4">
          <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <span className="text-sm text-gray-600">
            {isOnline ? 'Online - Ready to help' : 'Offline - Please try again later'}
          </span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <button
                key={action.id}
                onClick={() => handleQuickAction(action)}
                className="p-4 text-left bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-all duration-200 hover:shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`h-6 w-6 ${action.color}`} />
                  <div>
                    <p className="font-medium text-gray-900">{action.label}</p>
                    <p className="text-sm text-gray-600">Tap to start conversation</p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Chat Interface */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <MessageSquare className="h-5 w-5 mr-2 text-primary-600" />
            Medical Chat
          </h3>
          <button
            onClick={clearChat}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            title="Clear chat"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-96 overflow-y-auto space-y-4 mb-4 p-4 bg-gray-50 rounded-lg">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg border-2 ${
                  message.isUser ? 'bg-blue-500 text-white' : getMessageStyle(message)
                }`}>
                  {!message.isUser && (
                    <div className="flex items-center space-x-2 mb-2">
                      {getMessageIcon(message.type)}
                      <span className="text-xs font-medium">AI Assistant</span>
                    </div>
                  )}
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-2 ${
                    message.isUser ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="bg-gray-100 text-gray-900 px-4 py-3 rounded-lg border-2 border-gray-200">
                <div className="flex items-center space-x-2">
                  <Bot className="h-4 w-4 text-primary-600" />
                  <span className="text-xs font-medium">AI Assistant</span>
                </div>
                <div className="flex space-x-1 mt-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask me about your health, medications, or symptoms..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            disabled={isTyping}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim() || isTyping}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Emergency Notice */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-6 w-6 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-red-800 mb-1">Important Notice</h4>
            <p className="text-sm text-red-700">
              This AI assistant provides general health information only and cannot replace professional medical advice, diagnosis, or treatment. 
              For medical emergencies, call 911 immediately. Always consult with qualified healthcare providers for medical concerns.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card text-center">
          <Phone className="h-8 w-8 text-primary-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900 mb-1">Emergency</h4>
          <p className="text-sm text-gray-600">Call 911 for emergencies</p>
        </div>
        
        <div className="card text-center">
          <MapPin className="h-8 w-8 text-green-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900 mb-1">Find Doctor</h4>
          <p className="text-sm text-gray-600">Locate nearby healthcare providers</p>
        </div>
        
        <div className="card text-center">
          <Clock className="h-8 w-8 text-purple-600 mx-auto mb-2" />
          <h4 className="font-semibold text-gray-900 mb-1">24/7 Support</h4>
          <p className="text-sm text-gray-600">Available around the clock</p>
        </div>
      </div>
    </div>
  )
}
