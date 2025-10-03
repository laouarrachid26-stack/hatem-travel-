'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function LiveDealsCounter({ offer, className = "" }) {
  const [remainingSeats, setRemainingSeats] = useState(null)
  const [urgencyLevel, setUrgencyLevel] = useState('normal')

  useEffect(() => {
    // Generate realistic remaining seats based on offer title hash
    const generateSeats = (title) => {
      const hash = title.split('').reduce((a, b) => {
        a = ((a << 5) - a) + b.charCodeAt(0)
        return a & a
      }, 0)
      const seats = Math.abs(hash % 15) + 1 // 1-15 seats
      return seats
    }

    if (offer?.title) {
      const seats = generateSeats(offer.title)
      setRemainingSeats(seats)
      
      // Set urgency level based on remaining seats
      if (seats <= 3) setUrgencyLevel('critical')
      else if (seats <= 7) setUrgencyLevel('warning')
      else setUrgencyLevel('normal')
    }
  }, [offer])

  if (!remainingSeats) return null

  const getUrgencyStyles = () => {
    switch (urgencyLevel) {
      case 'critical':
        return {
          bg: 'bg-red-100 dark:bg-red-900/20 border-red-300 dark:border-red-700',
          text: 'text-red-800 dark:text-red-300',
          icon: '🔥',
          pulse: true
        }
      case 'warning':
        return {
          bg: 'bg-orange-100 dark:bg-orange-900/20 border-orange-300 dark:border-orange-700',
          text: 'text-orange-800 dark:text-orange-300',
          icon: '⚡',
          pulse: false
        }
      default:
        return {
          bg: 'bg-green-100 dark:bg-green-900/20 border-green-300 dark:border-green-700',
          text: 'text-green-800 dark:text-green-300',
          icon: '✅',
          pulse: false
        }
    }
  }

  const styles = getUrgencyStyles()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`${styles.bg} border-2 ${styles.bg.includes('border') ? '' : 'border-transparent'} rounded-lg p-3 ${className}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-lg">{styles.icon}</span>
          <div>
            <p className={`${styles.text} font-semibold text-sm`}>
              {urgencyLevel === 'critical' ? 'Almost Sold Out!' : 
               urgencyLevel === 'warning' ? 'Limited Availability' : 
               'Available Now'}
            </p>
            <p className={`${styles.text} text-xs opacity-80`}>
              Only <span className="font-bold">{remainingSeats}</span> spots left
            </p>
          </div>
        </div>
        
        {styles.pulse && (
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="w-3 h-3 bg-red-500 rounded-full"
          />
        )}
      </div>
    </motion.div>
  )
}
