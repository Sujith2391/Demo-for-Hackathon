'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  Calendar, 
  Target, 
  CheckCircle, 
  Clock, 
  Award, 
  Activity,
  BarChart3,
  PieChart,
  LineChart
} from 'lucide-react'

interface UserProgress {
  points: number
  level: number
  streak: number
  translationsCompleted: number
  lastActiveDate: string
}

interface ProgressDashboardProps {
  userProgress: UserProgress
}

interface DailyActivity {
  date: string
  translations: number
  voiceInteractions: number
  chatbotQueries: number
  pointsEarned: number
}

interface HealthMetric {
  name: string
  value: number
  target: number
  unit: string
  trend: 'up' | 'down' | 'stable'
}

export default function ProgressDashboard({ userProgress }: ProgressDashboardProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('week')
  const [dailyActivities, setDailyActivities] = useState<DailyActivity[]>([])
  const [healthMetrics, setHealthMetrics] = useState<HealthMetric[]>([])

  useEffect(() => {
    // Generate mock data for demonstration
    generateMockData()
  }, [selectedPeriod])

  const generateMockData = () => {
    const activities: DailyActivity[] = []
    const today = new Date()
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      
      activities.push({
        date: date.toISOString().split('T')[0],
        translations: Math.floor(Math.random() * 5) + 1,
        voiceInteractions: Math.floor(Math.random() * 10) + 1,
        chatbotQueries: Math.floor(Math.random() * 8) + 1,
        pointsEarned: Math.floor(Math.random() * 50) + 10
      })
    }
    
    setDailyActivities(activities)
    
    // Generate health metrics
    setHealthMetrics([
      {
        name: 'Medication Adherence',
        value: 85,
        target: 90,
        unit: '%',
        trend: 'up'
      },
      {
        name: 'Daily Check-ins',
        value: 7,
        target: 7,
        unit: 'days',
        trend: 'stable'
      },
      {
        name: 'Translation Accuracy',
        value: 92,
        target: 95,
        unit: '%',
        trend: 'up'
      },
      {
        name: 'Voice Interactions',
        value: 15,
        target: 10,
        unit: 'per day',
        trend: 'up'
      }
    ])
  }

  const getStreakStatus = () => {
    const lastActive = new Date(userProgress.lastActiveDate)
    const today = new Date()
    const diffTime = today.getTime() - lastActive.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) return { status: 'active', message: 'Great job! You\'re on fire!' }
    if (diffDays === 1) return { status: 'warning', message: 'Keep it up! Don\'t break the streak!' }
    return { status: 'broken', message: 'Start a new streak today!' }
  }

  const getNextLevelPoints = () => {
    return (userProgress.level * 100) - userProgress.points
  }

  const getProgressPercentage = () => {
    const currentLevelPoints = (userProgress.level - 1) * 100
    const nextLevelPoints = userProgress.level * 100
    const progressInLevel = userProgress.points - currentLevelPoints
    const levelRange = nextLevelPoints - currentLevelPoints
    return (progressInLevel / levelRange) * 100
  }

  const streakStatus = getStreakStatus()

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mb-4"
        >
          <BarChart3 className="h-8 w-8 text-white" />
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Progress Dashboard</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Track your health journey, daily activities, and achievements
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Current Level</p>
              <p className="text-2xl font-bold text-primary-600">{userProgress.level}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-blue-500 rounded-full flex items-center justify-center">
              <Award className="h-6 w-6 text-white" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Points</p>
              <p className="text-2xl font-bold text-green-600">{userProgress.points}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
              <Target className="h-6 w-6 text-white" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Current Streak</p>
              <p className="text-2xl font-bold text-orange-600">{userProgress.streak}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
              <Activity className="h-6 w-6 text-white" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Translations</p>
              <p className="text-2xl font-bold text-purple-600">{userProgress.translationsCompleted}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Level Progress */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Level Progress</h3>
          <span className="text-sm text-gray-600">
            {getNextLevelPoints()} points to next level
          </span>
        </div>
        
        <div className="progress-bar">
          <motion.div
            className="progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${getProgressPercentage()}%` }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </div>
        
        <div className="flex justify-between text-sm text-gray-600 mt-2">
          <span>Level {userProgress.level}</span>
          <span>Level {userProgress.level + 1}</span>
        </div>
      </div>

      {/* Streak Status */}
      <div className={`card ${
        streakStatus.status === 'active' ? 'bg-green-50 border-green-200' :
        streakStatus.status === 'warning' ? 'bg-yellow-50 border-yellow-200' :
        'bg-red-50 border-red-200'
      }`}>
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
            streakStatus.status === 'active' ? 'bg-green-500' :
            streakStatus.status === 'warning' ? 'bg-yellow-500' :
            'bg-red-500'
          }`}>
            <Activity className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Daily Streak</h3>
            <p className={`text-sm ${
              streakStatus.status === 'active' ? 'text-green-700' :
              streakStatus.status === 'warning' ? 'text-yellow-700' :
              'text-red-700'
            }`}>
              {streakStatus.message}
            </p>
          </div>
        </div>
      </div>

      {/* Health Metrics */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Health Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {healthMetrics.map((metric, index) => (
            <motion.div
              key={metric.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-gray-50 rounded-lg p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{metric.name}</h4>
                <div className={`flex items-center space-x-1 ${
                  metric.trend === 'up' ? 'text-green-600' :
                  metric.trend === 'down' ? 'text-red-600' :
                  'text-gray-600'
                }`}>
                  <TrendingUp className={`h-4 w-4 ${
                    metric.trend === 'down' ? 'rotate-180' : ''
                  }`} />
                </div>
              </div>
              
              <div className="flex items-baseline space-x-2 mb-2">
                <span className="text-2xl font-bold text-gray-900">
                  {metric.value}
                </span>
                <span className="text-sm text-gray-600">{metric.unit}</span>
              </div>
              
              <div className="progress-bar h-2">
                <div 
                  className="progress-fill h-full"
                  style={{ width: `${(metric.value / metric.target) * 100}%` }}
                />
              </div>
              
              <p className="text-xs text-gray-600 mt-1">
                Target: {metric.target} {metric.unit}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Daily Activity Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Daily Activity</h3>
          <div className="flex space-x-2">
            {['week', 'month', 'year'].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period as any)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  selectedPeriod === period
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        <div className="space-y-4">
          {dailyActivities.map((activity, index) => (
            <motion.div
              key={activity.date}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {new Date(activity.date).toLocaleDateString('en-US', { 
                      weekday: 'short', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </p>
                  <p className="text-sm text-gray-600">
                    {activity.translations} translations, {activity.voiceInteractions} voice calls
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="font-bold text-green-600">+{activity.pointsEarned} pts</p>
                <p className="text-sm text-gray-600">{activity.chatbotQueries} queries</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Achievements Preview */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Achievements</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: 'First Translation', icon: '🎯', earned: true },
            { name: 'Voice Master', icon: '🎤', earned: true },
            { name: 'Streak Keeper', icon: '🔥', earned: userProgress.streak >= 3 },
            { name: 'Level Up', icon: '⭐', earned: userProgress.level > 1 },
            { name: 'Daily Check-in', icon: '✅', earned: true },
            { name: 'Translation Expert', icon: '🏆', earned: userProgress.translationsCompleted >= 10 }
          ].map((achievement, index) => (
            <motion.div
              key={achievement.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
              className={`p-4 rounded-lg border-2 transition-all ${
                achievement.earned
                  ? 'border-green-200 bg-green-50'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{achievement.icon}</div>
                <div>
                  <p className={`font-medium ${
                    achievement.earned ? 'text-green-800' : 'text-gray-600'
                  }`}>
                    {achievement.name}
                  </p>
                  <p className={`text-sm ${
                    achievement.earned ? 'text-green-600' : 'text-gray-500'
                  }`}>
                    {achievement.earned ? 'Earned!' : 'Locked'}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
