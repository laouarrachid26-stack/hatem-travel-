'use client'

import Navbar from '../../components/Navbar'
import SmartTripSuggestions from '../../components/SmartTripSuggestions'
import { motion } from 'framer-motion'

export default function SuggestionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 dark:text-white mb-4">
              🧭 Smart Trip Finder
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Let our AI-powered quiz find your perfect destination based on your preferences, budget, and travel style.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <SmartTripSuggestions />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: '🤖',
                title: 'AI-Powered',
                description: 'Smart algorithm analyzes your preferences'
              },
              {
                icon: '🎯',
                title: 'Personalized',
                description: 'Tailored recommendations just for you'
              },
              {
                icon: '⚡',
                title: 'Quick & Easy',
                description: 'Get results in under 2 minutes'
              },
              {
                icon: '🌍',
                title: 'Global Destinations',
                description: 'Discover amazing places worldwide'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="text-center p-6 rounded-xl bg-gradient-to-b from-gray-50 to-white dark:from-gray-700 dark:to-gray-600 shadow-lg"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
