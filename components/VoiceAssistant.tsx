'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, MicOff, Volume2, VolumeX, Play, Pause, RotateCcw, MessageSquare } from 'lucide-react'
import toast from 'react-hot-toast'

interface VoiceMessage {
  id: string
  text: string
  timestamp: Date
  isUser: boolean
  isPlaying?: boolean
}

export default function VoiceAssistant() {
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [messages, setMessages] = useState<VoiceMessage[]>([])
  const [currentTranscript, setCurrentTranscript] = useState('')
  const [isSupported, setIsSupported] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState('en-US')
  
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null)

  const languages = [
    { code: 'en-US', name: 'English (US)', flag: '🇺🇸' },
    { code: 'es-ES', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr-FR', name: 'French', flag: '🇫🇷' },
    { code: 'de-DE', name: 'German', flag: '🇩🇪' },
    { code: 'it-IT', name: 'Italian', flag: '🇮🇹' },
    { code: 'pt-BR', name: 'Portuguese', flag: '🇵🇹' },
    { code: 'zh-CN', name: 'Chinese', flag: '🇨🇳' },
    { code: 'ja-JP', name: 'Japanese', flag: '🇯🇵' },
    { code: 'ko-KR', name: 'Korean', flag: '🇰🇷' },
    { code: 'ar-SA', name: 'Arabic', flag: '🇸🇦' },
  ]

  useEffect(() => {
    // Check for speech recognition support
    if (typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      setIsSupported(true)
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      
      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = selectedLanguage
      
      recognitionRef.current.onstart = () => {
        setIsListening(true)
        toast.success('Voice assistant is listening...')
      }
      
      recognitionRef.current.onresult = (event: any) => {
        let finalTranscript = ''
        let interimTranscript = ''
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalTranscript += transcript
          } else {
            interimTranscript += transcript
          }
        }
        
        setCurrentTranscript(interimTranscript)
        
        if (finalTranscript) {
          handleUserMessage(finalTranscript)
        }
      }
      
      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error)
        setIsListening(false)
        toast.error('Speech recognition error. Please try again.')
      }
      
      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    } else {
      setIsSupported(false)
      toast.error('Speech recognition not supported in this browser')
    }
  }, [selectedLanguage])

  const handleUserMessage = async (text: string) => {
    const userMessage: VoiceMessage = {
      id: Date.now().toString(),
      text: text.trim(),
      timestamp: new Date(),
      isUser: true
    }
    
    setMessages(prev => [...prev, userMessage])
    setCurrentTranscript('')
    
    // Simulate AI response
    const aiResponse = await generateAIResponse(text)
    const aiMessage: VoiceMessage = {
      id: (Date.now() + 1).toString(),
      text: aiResponse,
      timestamp: new Date(),
      isUser: false
    }
    
    setMessages(prev => [...prev, aiMessage])
    speakText(aiResponse)
  }

  const generateAIResponse = async (userInput: string): Promise<string> => {
    // Enhanced medical responses with realistic dummy data
    const medicalResponses = {
      medication: [
        "I understand you're asking about your medication. Please take it as prescribed by your doctor, typically twice daily with food.",
        "For medication questions, always follow your doctor's instructions. If you miss a dose, take it as soon as you remember.",
        "Make sure to take your medication at the same time each day for best results. Don't stop taking it without consulting your doctor."
      ],
      symptoms: [
        "I can help guide you, but for symptom assessment, please consult with a healthcare provider for proper evaluation.",
        "If your symptoms are severe or worsening, please seek immediate medical attention. For non-emergency symptoms, consider scheduling an appointment.",
        "Keep track of your symptoms and their duration. This information will be helpful for your doctor's visit."
      ],
      pain: [
        "Pain management is important. If you're experiencing severe pain, please contact your healthcare provider immediately.",
        "For mild pain, rest and over-the-counter pain relievers may help, but always consult your doctor first.",
        "Pain that persists or worsens should be evaluated by a medical professional."
      ],
      emergency: [
        "🚨 EMERGENCY ALERT: If you're experiencing a medical emergency, please call 911 or go to the nearest emergency room immediately.",
        "For life-threatening symptoms like chest pain, difficulty breathing, or severe bleeding, call emergency services right away.",
        "This AI assistant cannot provide emergency medical care. Please seek immediate professional help for urgent situations."
      ],
      translation: [
        "I can help you translate medical documents. Please upload photos of your prescriptions or medical instructions.",
        "For document translation, go to the Photo Upload section and select your target language.",
        "Our AI translation service supports 10+ languages and provides high-accuracy medical translations."
      ],
      appointment: [
        "I can help you find healthcare providers in your area. Please provide your location or zip code.",
        "For appointment scheduling, contact your doctor's office directly or use our provider finder feature.",
        "Remember to bring your insurance card and a list of current medications to your appointment."
      ],
      general: [
        "I'm here to help with your health questions. Remember, I can provide general health information, but always consult healthcare professionals for medical advice.",
        "Your health is important. If you have specific medical concerns, please schedule an appointment with a healthcare provider.",
        "I can assist with medication guidance, symptom checking, and finding healthcare providers. How else can I help you today?"
      ]
    }
    
    const input = userInput.toLowerCase()
    
    // Enhanced keyword matching with more realistic responses
    if (input.includes('emergency') || input.includes('urgent') || input.includes('911')) {
      return medicalResponses.emergency[Math.floor(Math.random() * medicalResponses.emergency.length)]
    } else if (input.includes('medication') || input.includes('medicine') || input.includes('pill') || input.includes('drug')) {
      return medicalResponses.medication[Math.floor(Math.random() * medicalResponses.medication.length)]
    } else if (input.includes('symptom') || input.includes('sick') || input.includes('ill')) {
      return medicalResponses.symptoms[Math.floor(Math.random() * medicalResponses.symptoms.length)]
    } else if (input.includes('pain') || input.includes('hurt') || input.includes('ache')) {
      return medicalResponses.pain[Math.floor(Math.random() * medicalResponses.pain.length)]
    } else if (input.includes('translate') || input.includes('document') || input.includes('prescription')) {
      return medicalResponses.translation[Math.floor(Math.random() * medicalResponses.translation.length)]
    } else if (input.includes('appointment') || input.includes('schedule') || input.includes('doctor') || input.includes('visit')) {
      return medicalResponses.appointment[Math.floor(Math.random() * medicalResponses.appointment.length)]
    } else if (input.includes('hello') || input.includes('hi') || input.includes('help')) {
      return "Hello! I'm your AI medical assistant. I can help with medication questions, symptom guidance, document translation, and finding healthcare providers. How can I assist you today?"
    }
    
    return medicalResponses.general[Math.floor(Math.random() * medicalResponses.general.length)]
  }

  const speakText = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = selectedLanguage
      utterance.rate = 0.9
      utterance.pitch = 1
      
      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      
      synthesisRef.current = utterance
      speechSynthesis.speak(utterance)
    }
  }

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      recognitionRef.current.start()
    }
  }

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop()
    }
  }

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && speechSynthesis.speaking) {
      speechSynthesis.cancel()
      setIsSpeaking(false)
    }
  }

  const clearMessages = () => {
    setMessages([])
    setCurrentTranscript('')
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mb-4"
        >
          <Mic className="h-8 w-8 text-white" />
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Voice Assistant</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Speak naturally to get medical guidance, translations, and assistance in your preferred language
        </p>
      </div>

      {!isSupported ? (
        <div className="card text-center py-12">
          <div className="text-red-500 mb-4">
            <MicOff className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Voice Assistant Not Supported</h3>
          <p className="text-gray-600">
            Your browser doesn't support speech recognition. Please use Chrome, Safari, or Edge for the best experience.
          </p>
        </div>
      ) : (
        <>
          {/* Language Selection */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Language</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setSelectedLanguage(lang.code)}
                  className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                    selectedLanguage === lang.code
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <div className="text-2xl mb-1">{lang.flag}</div>
                  <div className="text-sm font-medium">{lang.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Voice Controls */}
          <div className="card">
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <motion.button
                  onClick={isListening ? stopListening : startListening}
                  className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 ${
                    isListening
                      ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
                      : 'bg-green-500 hover:bg-green-600 text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isListening ? <MicOff className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
                </motion.button>
                
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-900">
                    {isListening ? 'Listening...' : 'Tap to speak'}
                  </p>
                  <p className="text-xs text-gray-500">
                    {isSpeaking ? 'Speaking...' : 'Ready to help'}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {isSpeaking && (
                  <button
                    onClick={stopSpeaking}
                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                    title="Stop speaking"
                  >
                    <VolumeX className="h-5 w-5" />
                  </button>
                )}
                
                <button
                  onClick={clearMessages}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Clear conversation"
                >
                  <RotateCcw className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Current Transcript */}
            {currentTranscript && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200"
              >
                <p className="text-sm text-blue-700">
                  <span className="font-medium">Listening:</span> {currentTranscript}
                </p>
              </motion.div>
            )}
          </div>

          {/* Conversation History */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <MessageSquare className="h-5 w-5 mr-2 text-blue-600" />
                Conversation
              </h3>
              <span className="text-sm text-gray-500">{messages.length} messages</span>
            </div>

            <div className="space-y-4 max-h-96 overflow-y-auto">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, x: message.isUser ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                        message.isUser
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p className={`text-xs mt-1 ${
                        message.isUser ? 'text-blue-100' : 'text-gray-500'
                      }`}>
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {messages.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>Start a conversation by speaking or clicking the microphone</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                "How do I take my medication?",
                "What are the side effects?",
                "When should I call the doctor?",
                "Translate my prescription"
              ].map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleUserMessage(action)}
                  className="p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors"
                >
                  <p className="text-sm font-medium text-gray-900">{action}</p>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
