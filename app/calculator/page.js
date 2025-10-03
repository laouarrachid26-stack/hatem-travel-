'use client'

import Navbar from '../../components/Navbar'
import TripCostCalculator from '../../components/TripCostCalculator'
import { motion } from 'framer-motion'

export default function CalculatorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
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
              💰 Trip Cost Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Plan your budget with our intelligent cost estimator. Get accurate pricing for flights, hotels, and activities.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <TripCostCalculator />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎯',
                title: 'Accurate Estimates',
                description: 'Real-time pricing based on current market rates and seasonal variations.'
              },
              {
                icon: '📊',
                title: 'Detailed Breakdown',
                description: 'See exactly where your money goes with comprehensive cost analysis.'
              },
              {
                icon: '⚡',
                title: 'Instant Results',
                description: 'Get your trip estimate in seconds with our smart calculation engine.'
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
