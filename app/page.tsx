'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Camera, Mic, Brain, Trophy, Bell, MessageCircle, Upload, CheckCircle } from 'lucide-react'
import PhotoUpload from '@/components/PhotoUpload'
import VoiceAssistant from '@/components/VoiceAssistant'
import ProgressDashboard from '@/components/ProgressDashboard'
import MedicalChatbot from '@/components/MedicalChatbot'
import GamificationPanel from '@/components/GamificationPanel'
import NotificationCenter from '@/components/NotificationCenter'
import { useLocalStorage } from '@/hooks/useLocalStorage'

export default function Home() {
  const [activeTab, setActiveTab] = useState('upload')
  const [userProgress, setUserProgress] = useLocalStorage('userProgress', {
    points: 0,
    level: 1,
    streak: 0,
    translationsCompleted: 0,
    lastActiveDate: new Date().toISOString()
  })

  const tabs = [
    { id: 'upload', label: 'Photo Upload', icon: Camera, color: 'text-blue-600' },
    { id: 'voice', label: 'Voice Assistant', icon: Mic, color: 'text-green-600' },
    { id: 'progress', label: 'Progress', icon: CheckCircle, color: 'text-purple-600' },
    { id: 'chatbot', label: 'AI Doctor', icon: Brain, color: 'text-red-600' },
    { id: 'gamify', label: 'Achievements', icon: Trophy, color: 'text-yellow-600' },
    { id: 'notifications', label: 'Reminders', icon: Bell, color: 'text-orange-600' },
  ]

  const handleTranslationComplete = () => {
    setUserProgress(prev => ({
      ...prev,
      points: prev.points + 10,
      translationsCompleted: prev.translationsCompleted + 1,
      level: Math.floor((prev.points + 10) / 100) + 1,
      lastActiveDate: new Date().toISOString()
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white shadow-lg border-b border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-primary-600 to-medical-600 p-3 rounded-xl">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AI HEALTH COMPANION</h1>
                <p className="text-sm text-gray-600">Your AI-powered Post Prescription Translator</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">Level {userProgress.level}</p>
                <p className="text-lg font-bold text-primary-600">{userProgress.points} pts</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-medical-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">{userProgress.level}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Navigation Tabs */}
      <motion.nav 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white shadow-sm border-b border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 overflow-x-auto py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-all duration-200 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-primary-100 text-primary-700 border-2 border-primary-300'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${activeTab === tab.id ? tab.color : ''}`} />
                  <span className="font-medium">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'upload' && (
            <PhotoUpload onTranslationComplete={handleTranslationComplete} />
          )}
          {activeTab === 'voice' && <VoiceAssistant />}
          {activeTab === 'progress' && <ProgressDashboard userProgress={userProgress} />}
          {activeTab === 'chatbot' && <MedicalChatbot />}
          {activeTab === 'gamify' && <GamificationPanel userProgress={userProgress} />}
          {activeTab === 'notifications' && <NotificationCenter />}
        </motion.div>
      </main>
    </div>
  )
}
