'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function FlashSaleCountdown({ endTime, discount = "50% OFF", className = "" }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })
  const [isExpired, setIsExpired] = useState(false)

  useEffect(() => {
    // If no endTime provided, create one 24 hours from now
    const targetTime = endTime || new Date(Date.now() + 24 * 60 * 60 * 1000)
    
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = new Date(targetTime).getTime() - now

      if (distance < 0) {
        setIsExpired(true)
        clearInterval(timer)
        return
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24))
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((distance % (1000 * 60)) / 1000)

      setTimeLeft({ days, hours, minutes, seconds })
    }, 1000)

    return () => clearInterval(timer)
  }, [endTime])

  if (isExpired) {
    return (
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0.5 }}
        className={`bg-gray-100 dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-xl p-4 text-center ${className}`}
      >
        <p className="text-gray-600 dark:text-gray-400 font-semibold">Flash Sale Ended</p>
      </motion.div>
    )
  }

  const TimeUnit = ({ value, label }) => (
    <motion.div
      key={value}
      initial={{ scale: 1 }}
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-gray-800 rounded-lg p-3 shadow-lg min-w-[60px]"
    >
      <div className="text-2xl font-bold text-red-600 dark:text-red-400">{value.toString().padStart(2, '0')}</div>
      <div className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold">{label}</div>
    </motion.div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-gradient-to-r from-red-600 to-pink-600 rounded-xl p-6 text-white shadow-2xl ${className}`}
    >
      {/* Flash Sale Header */}
      <div className="text-center mb-4">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
          className="inline-block text-3xl mb-2"
        >
          ⚡
        </motion.div>
        <h3 className="text-2xl font-bold mb-1">FLASH SALE</h3>
        <div className="bg-yellow-400 text-red-900 px-4 py-1 rounded-full inline-block font-bold text-lg">
          {discount}
        </div>
      </div>

      {/* Countdown Timer */}
      <div className="flex justify-center space-x-3 mb-4">
        <TimeUnit value={timeLeft.days} label="Days" />
        <div className="flex items-center text-2xl font-bold">:</div>
        <TimeUnit value={timeLeft.hours} label="Hours" />
        <div className="flex items-center text-2xl font-bold">:</div>
        <TimeUnit value={timeLeft.minutes} label="Min" />
        <div className="flex items-center text-2xl font-bold">:</div>
        <TimeUnit value={timeLeft.seconds} label="Sec" />
      </div>

      {/* Urgency Message */}
      <motion.div
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-center"
      >
        <p className="text-sm opacity-90">⏰ Limited time offer - Don't miss out!</p>
      </motion.div>
    </motion.div>
  )
}
