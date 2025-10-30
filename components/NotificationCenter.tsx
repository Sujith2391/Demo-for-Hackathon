'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Bell, 
  BellOff, 
  Clock, 
  Calendar, 
  Pill, 
  Heart, 
  Target, 
  Settings,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle,
  Info,
  Zap,
  Shield,
  Volume2,
  VolumeX,
  Smartphone,
  Mail,
  MessageSquare
} from 'lucide-react'
import toast from 'react-hot-toast'

interface Notification {
  id: string
  title: string
  message: string
  type: 'reminder' | 'achievement' | 'health' | 'system'
  priority: 'low' | 'medium' | 'high'
  scheduledTime: string
  isActive: boolean
  isRecurring: boolean
  frequency?: 'daily' | 'weekly' | 'monthly'
  icon: any
  color: string
}

interface NotificationSettings {
  pushNotifications: boolean
  emailNotifications: boolean
  soundEnabled: boolean
  reminderTime: string
  healthCheckReminders: boolean
  achievementNotifications: boolean
  systemUpdates: boolean
}

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [settings, setSettings] = useState<NotificationSettings>({
    pushNotifications: true,
    emailNotifications: true,
    soundEnabled: true,
    reminderTime: '09:00',
    healthCheckReminders: true,
    achievementNotifications: true,
    systemUpdates: true
  })
  const [showSettings, setShowSettings] = useState(false)
  const [newNotification, setNewNotification] = useState({
    title: '',
    message: '',
    type: 'reminder' as const,
    scheduledTime: '',
    isRecurring: false,
    frequency: 'daily' as const
  })

  useEffect(() => {
    generateDefaultNotifications()
    requestNotificationPermission()
  }, [])

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission()
      if (permission === 'granted') {
        toast.success('Notifications enabled!')
      }
    }
  }

  const generateDefaultNotifications = () => {
    const defaultNotifications: Notification[] = [
      {
        id: 'medication_reminder',
        title: 'Medication Reminder',
        message: 'Time to take your morning medication',
        type: 'reminder',
        priority: 'high',
        scheduledTime: '08:00',
        isActive: true,
        isRecurring: true,
        frequency: 'daily',
        icon: Pill,
        color: 'text-blue-600'
      },
      {
        id: 'health_check',
        title: 'Daily Health Check',
        message: 'How are you feeling today? Take a moment to check in',
        type: 'health',
        priority: 'medium',
        scheduledTime: '10:00',
        isActive: true,
        isRecurring: true,
        frequency: 'daily',
        icon: Heart,
        color: 'text-red-600'
      },
      {
        id: 'translation_practice',
        title: 'Translation Practice',
        message: 'Practice your medical document translations',
        type: 'reminder',
        priority: 'low',
        scheduledTime: '14:00',
        isActive: true,
        isRecurring: true,
        frequency: 'daily',
        icon: Target,
        color: 'text-green-600'
      },
      {
        id: 'appointment_reminder',
        title: 'Appointment Reminder',
        message: 'You have a doctor appointment tomorrow at 2 PM',
        type: 'reminder',
        priority: 'high',
        scheduledTime: '18:00',
        isActive: true,
        isRecurring: false,
        icon: Calendar,
        color: 'text-purple-600'
      },
      {
        id: 'achievement_unlocked',
        title: 'Achievement Unlocked!',
        message: 'You earned the "First Steps" badge',
        type: 'achievement',
        priority: 'medium',
        scheduledTime: new Date().toISOString(),
        isActive: false,
        isRecurring: false,
        icon: Zap,
        color: 'text-yellow-600'
      }
    ]

    setNotifications(defaultNotifications)
  }

  const addNotification = () => {
    if (!newNotification.title || !newNotification.message || !newNotification.scheduledTime) {
      toast.error('Please fill in all required fields')
      return
    }

    const notification: Notification = {
      id: Date.now().toString(),
      title: newNotification.title,
      message: newNotification.message,
      type: newNotification.type,
      priority: 'medium',
      scheduledTime: newNotification.scheduledTime,
      isActive: true,
      isRecurring: newNotification.isRecurring,
      frequency: newNotification.frequency,
      icon: getIconForType(newNotification.type),
      color: getColorForType(newNotification.type)
    }

    setNotifications(prev => [...prev, notification])
    setNewNotification({
      title: '',
      message: '',
      type: 'reminder',
      scheduledTime: '',
      isRecurring: false,
      frequency: 'daily'
    })
    toast.success('Notification added successfully!')
  }

  const getIconForType = (type: string) => {
    switch (type) {
      case 'reminder': return Clock
      case 'achievement': return Zap
      case 'health': return Heart
      case 'system': return Shield
      default: return Bell
    }
  }

  const getColorForType = (type: string) => {
    switch (type) {
      case 'reminder': return 'text-blue-600'
      case 'achievement': return 'text-yellow-600'
      case 'health': return 'text-red-600'
      case 'system': return 'text-gray-600'
      default: return 'text-gray-600'
    }
  }

  const toggleNotification = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, isActive: !notification.isActive }
          : notification
      )
    )
  }

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id))
    toast.success('Notification deleted')
  }

  const sendTestNotification = () => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Test Notification', {
        body: 'This is a test notification from AI Patient Translator',
        icon: '/favicon.ico'
      })
      toast.success('Test notification sent!')
    } else {
      toast.error('Notifications not enabled or supported')
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'low': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertCircle className="h-4 w-4" />
      case 'medium': return <Info className="h-4 w-4" />
      case 'low': return <CheckCircle className="h-4 w-4" />
      default: return <Bell className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mb-4"
        >
          <Bell className="h-8 w-8 text-white" />
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Notification Center</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Manage your daily reminders, health check-ins, and important notifications
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card text-center"
        >
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <Bell className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            {notifications.filter(n => n.isActive).length}
          </h3>
          <p className="text-sm text-gray-600">Active Notifications</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card text-center"
        >
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <Clock className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            {notifications.filter(n => n.isRecurring).length}
          </h3>
          <p className="text-sm text-gray-600">Recurring Reminders</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card text-center"
        >
          <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            {notifications.filter(n => n.type === 'achievement').length}
          </h3>
          <p className="text-sm text-gray-600">Achievement Alerts</p>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="card">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="btn-secondary flex items-center space-x-2"
            >
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </button>
            
            <button
              onClick={sendTestNotification}
              className="btn-primary flex items-center space-x-2"
            >
              <Bell className="h-4 w-4" />
              <span>Test Notification</span>
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Quick Actions:</span>
            <button
              onClick={() => setNewNotification(prev => ({ ...prev, type: 'reminder', title: 'Medication Reminder', message: 'Time to take your medication' }))}
              className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm hover:bg-blue-200 transition-colors"
            >
              + Medication
            </button>
            <button
              onClick={() => setNewNotification(prev => ({ ...prev, type: 'health', title: 'Health Check', message: 'How are you feeling today?' }))}
              className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-sm hover:bg-red-200 transition-colors"
            >
              + Health Check
            </button>
          </div>
        </div>
      </div>

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="card"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Smartphone className="h-5 w-5 text-blue-600" />
                    <span className="font-medium text-gray-900">Push Notifications</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.pushNotifications}
                      onChange={(e) => setSettings(prev => ({ ...prev, pushNotifications: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-green-600" />
                    <span className="font-medium text-gray-900">Email Notifications</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.emailNotifications}
                      onChange={(e) => setSettings(prev => ({ ...prev, emailNotifications: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Volume2 className="h-5 w-5 text-purple-600" />
                    <span className="font-medium text-gray-900">Sound Alerts</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.soundEnabled}
                      onChange={(e) => setSettings(prev => ({ ...prev, soundEnabled: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Default Reminder Time
                  </label>
                  <input
                    type="time"
                    value={settings.reminderTime}
                    onChange={(e) => setSettings(prev => ({ ...prev, reminderTime: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">Health Check Reminders</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.healthCheckReminders}
                        onChange={(e) => setSettings(prev => ({ ...prev, healthCheckReminders: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">Achievement Notifications</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.achievementNotifications}
                        onChange={(e) => setSettings(prev => ({ ...prev, achievementNotifications: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add New Notification */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Notification</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
            <input
              type="text"
              value={newNotification.title}
              onChange={(e) => setNewNotification(prev => ({ ...prev, title: e.target.value }))}
              placeholder="e.g., Medication Reminder"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
            <select
              value={newNotification.type}
              onChange={(e) => setNewNotification(prev => ({ ...prev, type: e.target.value as any }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="reminder">Reminder</option>
              <option value="health">Health Check</option>
              <option value="achievement">Achievement</option>
              <option value="system">System</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
            <textarea
              value={newNotification.message}
              onChange={(e) => setNewNotification(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Enter notification message..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Scheduled Time</label>
            <input
              type="time"
              value={newNotification.scheduledTime}
              onChange={(e) => setNewNotification(prev => ({ ...prev, scheduledTime: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={newNotification.isRecurring}
                onChange={(e) => setNewNotification(prev => ({ ...prev, isRecurring: e.target.checked }))}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700">Recurring</span>
            </label>
            
            {newNotification.isRecurring && (
              <select
                value={newNotification.frequency}
                onChange={(e) => setNewNotification(prev => ({ ...prev, frequency: e.target.value as any }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            )}
          </div>
          
          <div className="md:col-span-2">
            <button
              onClick={addNotification}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Add Notification</span>
            </button>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Notifications</h3>
        <div className="space-y-4">
          <AnimatePresence>
            {notifications.map((notification, index) => {
              const Icon = notification.icon
              return (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    notification.isActive
                      ? 'bg-white border-gray-200 shadow-sm'
                      : 'bg-gray-50 border-gray-200 opacity-60'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      notification.isActive ? 'bg-primary-100' : 'bg-gray-200'
                    }`}>
                      <Icon className={`h-5 w-5 ${
                        notification.isActive ? notification.color : 'text-gray-500'
                      }`} />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className={`font-semibold ${
                          notification.isActive ? 'text-gray-900' : 'text-gray-600'
                        }`}>
                          {notification.title}
                        </h4>
                        <div className="flex items-center space-x-2">
                          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(notification.priority)}`}>
                            {getPriorityIcon(notification.priority)}
                            <span>{notification.priority}</span>
                          </div>
                        </div>
                      </div>
                      
                      <p className={`text-sm mb-3 ${
                        notification.isActive ? 'text-gray-700' : 'text-gray-500'
                      }`}>
                        {notification.message}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{notification.scheduledTime}</span>
                          </span>
                          {notification.isRecurring && (
                            <span className="flex items-center space-x-1">
                              <Calendar className="h-4 w-4" />
                              <span>{notification.frequency}</span>
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => toggleNotification(notification.id)}
                            className={`p-2 rounded-lg transition-colors ${
                              notification.isActive
                                ? 'text-gray-600 hover:bg-gray-100'
                                : 'text-green-600 hover:bg-green-100'
                            }`}
                            title={notification.isActive ? 'Disable' : 'Enable'}
                          >
                            {notification.isActive ? <BellOff className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
                          </button>
                          
                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
