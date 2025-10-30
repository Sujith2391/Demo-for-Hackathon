'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Trophy, 
  Star, 
  Target, 
  Zap, 
  Award, 
  Crown, 
  Medal, 
  Shield,
  Flame,
  Calendar,
  CheckCircle,
  Lock,
  Gift,
  TrendingUp,
  Users,
  Clock,
  Heart
} from 'lucide-react'

interface UserProgress {
  points: number
  level: number
  streak: number
  translationsCompleted: number
  lastActiveDate: string
}

interface Achievement {
  id: string
  name: string
  description: string
  icon: any
  points: number
  earned: boolean
  earnedDate?: string
  category: 'translation' | 'streak' | 'social' | 'health' | 'special'
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
}

interface GamificationPanelProps {
  userProgress: UserProgress
}

export default function GamificationPanel({ userProgress }: GamificationPanelProps) {
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [showEarnedOnly, setShowEarnedOnly] = useState(false)

  useEffect(() => {
    generateAchievements()
  }, [userProgress])

  const generateAchievements = () => {
    const allAchievements: Achievement[] = [
      // Translation Achievements
      {
        id: 'first_translation',
        name: 'First Steps',
        description: 'Complete your first translation',
        icon: Target,
        points: 10,
        earned: userProgress.translationsCompleted >= 1,
        category: 'translation',
        rarity: 'common'
      },
      {
        id: 'translation_novice',
        name: 'Translation Novice',
        description: 'Complete 5 translations',
        icon: Star,
        points: 25,
        earned: userProgress.translationsCompleted >= 5,
        category: 'translation',
        rarity: 'common'
      },
      {
        id: 'translation_expert',
        name: 'Translation Expert',
        description: 'Complete 25 translations',
        icon: Award,
        points: 100,
        earned: userProgress.translationsCompleted >= 25,
        category: 'translation',
        rarity: 'rare'
      },
      {
        id: 'translation_master',
        name: 'Translation Master',
        description: 'Complete 100 translations',
        icon: Crown,
        points: 500,
        earned: userProgress.translationsCompleted >= 100,
        category: 'translation',
        rarity: 'epic'
      },

      // Streak Achievements
      {
        id: 'streak_starter',
        name: 'Streak Starter',
        description: 'Maintain a 3-day streak',
        icon: Flame,
        points: 20,
        earned: userProgress.streak >= 3,
        category: 'streak',
        rarity: 'common'
      },
      {
        id: 'streak_warrior',
        name: 'Streak Warrior',
        description: 'Maintain a 7-day streak',
        icon: Zap,
        points: 50,
        earned: userProgress.streak >= 7,
        category: 'streak',
        rarity: 'rare'
      },
      {
        id: 'streak_legend',
        name: 'Streak Legend',
        description: 'Maintain a 30-day streak',
        icon: Trophy,
        points: 200,
        earned: userProgress.streak >= 30,
        category: 'streak',
        rarity: 'epic'
      },

      // Health Achievements
      {
        id: 'health_conscious',
        name: 'Health Conscious',
        description: 'Use the medical chatbot 10 times',
        icon: Heart,
        points: 30,
        earned: false, // This would be tracked separately
        category: 'health',
        rarity: 'common'
      },
      {
        id: 'voice_master',
        name: 'Voice Master',
        description: 'Use voice assistant 50 times',
        icon: Zap,
        points: 75,
        earned: false, // This would be tracked separately
        category: 'health',
        rarity: 'rare'
      },

      // Special Achievements
      {
        id: 'early_bird',
        name: 'Early Bird',
        description: 'Use the app before 8 AM',
        icon: Clock,
        points: 15,
        earned: false,
        category: 'special',
        rarity: 'common'
      },
      {
        id: 'night_owl',
        name: 'Night Owl',
        description: 'Use the app after 10 PM',
        icon: Calendar,
        points: 15,
        earned: false,
        category: 'special',
        rarity: 'common'
      },
      {
        id: 'level_up',
        name: 'Level Up',
        description: 'Reach level 5',
        icon: TrendingUp,
        points: 100,
        earned: userProgress.level >= 5,
        category: 'special',
        rarity: 'rare'
      },
      {
        id: 'point_collector',
        name: 'Point Collector',
        description: 'Earn 1000 points',
        icon: Gift,
        points: 50,
        earned: userProgress.points >= 1000,
        category: 'special',
        rarity: 'epic'
      }
    ]

    setAchievements(allAchievements)
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return 'text-gray-600 bg-gray-100'
      case 'rare':
        return 'text-blue-600 bg-blue-100'
      case 'epic':
        return 'text-purple-600 bg-purple-100'
      case 'legendary':
        return 'text-yellow-600 bg-yellow-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return <Star className="h-4 w-4" />
      case 'rare':
        return <Award className="h-4 w-4" />
      case 'epic':
        return <Crown className="h-4 w-4" />
      case 'legendary':
        return <Trophy className="h-4 w-4" />
      default:
        return <Star className="h-4 w-4" />
    }
  }

  const filteredAchievements = achievements.filter(achievement => {
    const categoryMatch = selectedCategory === 'all' || achievement.category === selectedCategory
    const earnedMatch = !showEarnedOnly || achievement.earned
    return categoryMatch && earnedMatch
  })

  const earnedAchievements = achievements.filter(a => a.earned)
  const totalPoints = earnedAchievements.reduce((sum, a) => sum + a.points, 0)

  const categories = [
    { id: 'all', name: 'All', icon: Trophy },
    { id: 'translation', name: 'Translation', icon: Target },
    { id: 'streak', name: 'Streak', icon: Flame },
    { id: 'health', name: 'Health', icon: Heart },
    { id: 'special', name: 'Special', icon: Gift }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mb-4"
        >
          <Trophy className="h-8 w-8 text-white" />
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Achievements & Rewards</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Unlock achievements, earn points, and level up your health journey
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card text-center"
        >
          <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <Trophy className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{earnedAchievements.length}</h3>
          <p className="text-sm text-gray-600">Achievements Earned</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card text-center"
        >
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <Star className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{totalPoints}</h3>
          <p className="text-sm text-gray-600">Total Points</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card text-center"
        >
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <Target className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{userProgress.level}</h3>
          <p className="text-sm text-gray-600">Current Level</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card text-center"
        >
          <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <Flame className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{userProgress.streak}</h3>
          <p className="text-sm text-gray-600">Day Streak</p>
        </motion.div>
      </div>

      {/* Level Progress */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Level Progress</h3>
          <span className="text-sm text-gray-600">
            {userProgress.points} / {(userProgress.level + 1) * 100} points
          </span>
        </div>
        
        <div className="progress-bar">
          <motion.div
            className="progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${(userProgress.points % 100) / 100 * 100}%` }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </div>
        
        <div className="flex justify-between text-sm text-gray-600 mt-2">
          <span>Level {userProgress.level}</span>
          <span>Level {userProgress.level + 1}</span>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-primary-100 text-primary-700 border-2 border-primary-300'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{category.name}</span>
                </button>
              )
            })}
          </div>
          
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={showEarnedOnly}
              onChange={(e) => setShowEarnedOnly(e.target.checked)}
              className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm text-gray-700">Show earned only</span>
          </label>
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredAchievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.1 }}
                className={`card transition-all duration-200 ${
                  achievement.earned
                    ? 'bg-gradient-to-br from-green-50 to-blue-50 border-green-200 shadow-lg'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    achievement.earned
                      ? 'bg-gradient-to-r from-green-500 to-blue-500'
                      : 'bg-gray-300'
                  }`}>
                    <Icon className={`h-6 w-6 ${
                      achievement.earned ? 'text-white' : 'text-gray-500'
                    }`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className={`font-semibold ${
                        achievement.earned ? 'text-gray-900' : 'text-gray-600'
                      }`}>
                        {achievement.name}
                      </h4>
                      <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getRarityColor(achievement.rarity)}`}>
                        {getRarityIcon(achievement.rarity)}
                        <span>{achievement.rarity}</span>
                      </div>
                    </div>
                    
                    <p className={`text-sm mb-3 ${
                      achievement.earned ? 'text-gray-700' : 'text-gray-500'
                    }`}>
                      {achievement.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm font-medium text-gray-900">
                          {achievement.points} pts
                        </span>
                      </div>
                      
                      {achievement.earned ? (
                        <div className="flex items-center space-x-1 text-green-600">
                          <CheckCircle className="h-4 w-4" />
                          <span className="text-xs font-medium">Earned</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-1 text-gray-400">
                          <Lock className="h-4 w-4" />
                          <span className="text-xs font-medium">Locked</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {/* Recent Achievements */}
      {earnedAchievements.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Achievements</h3>
          <div className="space-y-3">
            {earnedAchievements.slice(-3).map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg border border-green-200"
                >
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-green-800">{achievement.name}</p>
                    <p className="text-sm text-green-600">+{achievement.points} points</p>
                  </div>
                  <div className="text-green-500">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      )}

      {/* Next Goals */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Next Goals</h3>
        <div className="space-y-3">
          {[
            { goal: 'Complete 10 more translations', progress: userProgress.translationsCompleted, target: 10, type: 'translation' },
            { goal: 'Reach 7-day streak', progress: userProgress.streak, target: 7, type: 'streak' },
            { goal: 'Earn 500 more points', progress: userProgress.points % 500, target: 500, type: 'points' }
          ].map((goal, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 rounded-lg p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">{goal.goal}</span>
                <span className="text-sm text-gray-600">
                  {goal.progress}/{goal.target}
                </span>
              </div>
              <div className="progress-bar h-2">
                <div 
                  className="progress-fill h-full"
                  style={{ width: `${Math.min((goal.progress / goal.target) * 100, 100)}%` }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
