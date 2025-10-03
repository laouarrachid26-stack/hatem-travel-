'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LiveBookingNotifications() {
  const [currentNotification, setCurrentNotification] = useState(null)
  const [isVisible, setIsVisible] = useState(false)

  // Sample booking data - in real app, this would come from your backend
  const sampleBookings = [
    { name: "Ahmed", city: "Algiers", destination: "Dubai", time: "2 min ago", avatar: "🧑‍💼" },
    { name: "Fatima", city: "Oran", destination: "Paris", time: "5 min ago", avatar: "👩‍💼" },
    { name: "Youssef", city: "Constantine", destination: "Istanbul", time: "8 min ago", avatar: "👨‍💼" },
    { name: "Amina", city: "Annaba", destination: "London", time: "12 min ago", avatar: "👩‍🎓" },
    { name: "Omar", city: "Tlemcen", destination: "Rome", time: "15 min ago", avatar: "👨‍🎓" },
    { name: "Khadija", city: "Batna", destination: "Barcelona", time: "18 min ago", avatar: "👩‍💻" },
    { name: "Mehdi", city: "Sétif", destination: "Amsterdam", time: "22 min ago", avatar: "👨‍💻" },
    { name: "Nour", city: "Béjaïa", destination: "Vienna", time: "25 min ago", avatar: "👩‍🔬" },
    { name: "Karim", city: "Mostaganem", destination: "Prague", time: "28 min ago", avatar: "👨‍🔬" },
    { name: "Leila", city: "Skikda", destination: "Budapest", time: "32 min ago", avatar: "👩‍⚕️" }
  ]

  useEffect(() => {
    const showNotification = () => {
      // Pick a random booking
      const randomBooking = sampleBookings[Math.floor(Math.random() * sampleBookings.length)]
      
      // Update time to be more recent and realistic
      const timeOptions = ["just now", "1 min ago", "2 min ago", "3 min ago", "5 min ago"]
      const updatedBooking = {
        ...randomBooking,
        time: timeOptions[Math.floor(Math.random() * timeOptions.length)]
      }
      
      setCurrentNotification(updatedBooking)
      setIsVisible(true)

      // Hide after 4 seconds
      setTimeout(() => {
        setIsVisible(false)
      }, 4000)
    }

    // Show first notification after 3 seconds
    const initialTimer = setTimeout(showNotification, 3000)

    // Then show notifications every 8-15 seconds
    const interval = setInterval(() => {
      const randomDelay = Math.random() * 7000 + 8000 // 8-15 seconds
      setTimeout(showNotification, randomDelay)
    }, 15000)

    return () => {
      clearTimeout(initialTimer)
      clearInterval(interval)
    }
  }, [])

  return (
    <AnimatePresence>
      {isVisible && currentNotification && (
        <motion.div
          initial={{ opacity: 0, x: 300, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 300, scale: 0.8 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="fixed bottom-20 right-6 z-50 max-w-sm"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 p-4 backdrop-blur-sm">
            <div className="flex items-center space-x-3">
              {/* Avatar */}
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-2xl">
                {currentNotification.avatar}
              </div>
              
              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-xs text-green-600 dark:text-green-400 font-semibold uppercase">
                    New Booking
                  </span>
                </div>
                
                <p className="text-sm font-semibold text-gray-800 dark:text-white">
                  <span className="text-blue-600 dark:text-blue-400">{currentNotification.name}</span> from {currentNotification.city}
                </p>
                
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  just booked <span className="font-semibold text-purple-600 dark:text-purple-400">{currentNotification.destination}</span>
                </p>
                
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  {currentNotification.time}
                </p>
              </div>

              {/* Close button */}
              <button
                onClick={() => setIsVisible(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Progress bar */}
            <motion.div
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: 4, ease: "linear" }}
              className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-3"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
