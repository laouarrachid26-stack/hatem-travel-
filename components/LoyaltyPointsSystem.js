'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function LoyaltyPointsSystem() {
  const [userPoints, setUserPoints] = useState(0)
  const [userTier, setUserTier] = useState('Bronze')
  const [showPointsModal, setShowPointsModal] = useState(false)
  const [earnedPoints, setEarnedPoints] = useState(0)

  const tiers = {
    Bronze: { min: 0, max: 999, color: 'from-amber-600 to-amber-800', icon: '🥉', benefits: ['5% discount on bookings', 'Priority email support'] },
    Silver: { min: 1000, max: 4999, color: 'from-gray-400 to-gray-600', icon: '🥈', benefits: ['10% discount on bookings', 'Free airport transfers', 'Priority phone support'] },
    Gold: { min: 5000, max: 9999, color: 'from-yellow-400 to-yellow-600', icon: '🥇', benefits: ['15% discount on bookings', 'Free upgrades', 'Dedicated account manager', 'Lounge access'] },
    Platinum: { min: 10000, max: Infinity, color: 'from-purple-400 to-purple-600', icon: '💎', benefits: ['20% discount on bookings', 'VIP treatment', 'Exclusive deals', 'Concierge service'] }
  }

  const pointsActivities = [
    { action: 'Book a trip', points: 100, icon: '✈️' },
    { action: 'Write a review', points: 50, icon: '⭐' },
    { action: 'Refer a friend', points: 200, icon: '👥' },
    { action: 'Social media share', points: 25, icon: '📱' },
    { action: 'Newsletter signup', points: 50, icon: '📧' },
    { action: 'Complete profile', points: 75, icon: '👤' }
  ]

  const rewards = [
    { name: 'Free Airport Transfer', points: 500, icon: '🚗', description: 'Complimentary airport pickup/drop-off' },
    { name: '$50 Travel Voucher', points: 1000, icon: '💰', description: 'Use on any booking over $500' },
    { name: 'Hotel Upgrade', points: 1500, icon: '🏨', description: 'Free room upgrade at partner hotels' },
    { name: 'Free City Tour', points: 2000, icon: '🗺️', description: 'Guided tour in any destination' },
    { name: '$200 Flight Credit', points: 4000, icon: '🎫', description: 'Credit towards flight bookings' },
    { name: 'VIP Lounge Access', points: 3000, icon: '🥂', description: 'Airport lounge access for 1 year' }
  ]

  useEffect(() => {
    // Load user points from localStorage
    const savedPoints = localStorage.getItem('loyaltyPoints')
    if (savedPoints) {
      const points = parseInt(savedPoints)
      setUserPoints(points)
      updateUserTier(points)
    }
  }, [])

  const updateUserTier = (points) => {
    for (const [tierName, tierData] of Object.entries(tiers)) {
      if (points >= tierData.min && points <= tierData.max) {
        setUserTier(tierName)
        break
      }
    }
  }

  const earnPoints = (points) => {
    const newPoints = userPoints + points
    setUserPoints(newPoints)
    setEarnedPoints(points)
    setShowPointsModal(true)
    localStorage.setItem('loyaltyPoints', newPoints.toString())
    updateUserTier(newPoints)
    
    // Hide modal after 3 seconds
    setTimeout(() => {
      setShowPointsModal(false)
    }, 3000)
  }

  const redeemReward = (reward) => {
    if (userPoints >= reward.points) {
      const newPoints = userPoints - reward.points
      setUserPoints(newPoints)
      localStorage.setItem('loyaltyPoints', newPoints.toString())
      updateUserTier(newPoints)
      alert(`🎉 Congratulations! You've redeemed: ${reward.name}`)
    } else {
      alert(`❌ You need ${reward.points - userPoints} more points to redeem this reward.`)
    }
  }

  const getProgressToNextTier = () => {
    const currentTier = tiers[userTier]
    const tierNames = Object.keys(tiers)
    const currentIndex = tierNames.indexOf(userTier)
    
    if (currentIndex === tierNames.length - 1) {
      return { progress: 100, pointsNeeded: 0, nextTier: null }
    }
    
    const nextTierName = tierNames[currentIndex + 1]
    const nextTier = tiers[nextTierName]
    const pointsNeeded = nextTier.min - userPoints
    const progress = ((userPoints - currentTier.min) / (nextTier.min - currentTier.min)) * 100
    
    return { progress: Math.max(0, progress), pointsNeeded: Math.max(0, pointsNeeded), nextTier: nextTierName }
  }

  const { progress, pointsNeeded, nextTier } = getProgressToNextTier()

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          🏆 Loyalty Rewards Program
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Earn points with every booking and unlock exclusive benefits
        </p>
      </div>

      {/* Current Status */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Points & Tier */}
        <div className={`bg-gradient-to-r ${tiers[userTier].color} rounded-xl p-6 text-white`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-2xl font-bold">{userTier} Member</h3>
              <p className="opacity-90">Current Status</p>
            </div>
            <div className="text-4xl">{tiers[userTier].icon}</div>
          </div>
          
          <div className="text-center mb-4">
            <div className="text-4xl font-bold">{userPoints.toLocaleString()}</div>
            <div className="opacity-90">Total Points</div>
          </div>

          {nextTier && (
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Progress to {nextTier}</span>
                <span>{pointsNeeded} points needed</span>
              </div>
              <div className="w-full bg-white bg-opacity-30 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="bg-white h-2 rounded-full"
                />
              </div>
            </div>
          )}
        </div>

        {/* Benefits */}
        <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Your Benefits</h3>
          <ul className="space-y-2">
            {tiers[userTier].benefits.map((benefit, index) => (
              <li key={index} className="flex items-center text-gray-700 dark:text-gray-300">
                <span className="text-green-500 mr-2">✓</span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Earn Points */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">
          💎 Ways to Earn Points
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          {pointsActivities.map((activity, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4 cursor-pointer"
              onClick={() => earnPoints(activity.points)}
            >
              <div className="text-center">
                <div className="text-3xl mb-2">{activity.icon}</div>
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">{activity.action}</h4>
                <div className="text-blue-600 dark:text-blue-400 font-bold">+{activity.points} pts</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Redeem Rewards */}
      <div>
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">
          🎁 Redeem Rewards
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rewards.map((reward, index) => (
            <div
              key={index}
              className={`bg-white dark:bg-gray-700 rounded-xl p-6 shadow-lg border-2 ${
                userPoints >= reward.points 
                  ? 'border-green-300 dark:border-green-600' 
                  : 'border-gray-200 dark:border-gray-600'
              }`}
            >
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">{reward.icon}</div>
                <h4 className="font-bold text-gray-800 dark:text-white mb-2">{reward.name}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{reward.description}</p>
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {reward.points.toLocaleString()} pts
                </div>
              </div>
              
              <button
                onClick={() => redeemReward(reward)}
                disabled={userPoints < reward.points}
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                  userPoints >= reward.points
                    ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:shadow-lg transform hover:scale-105'
                    : 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                }`}
              >
                {userPoints >= reward.points ? 'Redeem Now' : 'Not Enough Points'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Points Earned Modal */}
      {showPointsModal && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center max-w-sm mx-4">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Points Earned!</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              You've earned <span className="font-bold text-blue-600">+{earnedPoints}</span> points!
            </p>
            <div className="text-lg text-gray-700 dark:text-gray-300">
              Total: <span className="font-bold">{userPoints.toLocaleString()}</span> points
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
