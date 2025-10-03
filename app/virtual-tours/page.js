'use client'

import Navbar from '../../components/Navbar'
import Virtual360Tours from '../../components/Virtual360Tours'
import { motion } from 'framer-motion'

export default function VirtualToursPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-6 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-4"
          >
            🌐 Virtual 360° Tours
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl max-w-3xl mx-auto"
          >
            Explore the world's most amazing destinations from home with our immersive virtual reality experiences
          </motion.p>
        </div>
      </section>

      {/* Virtual Tours Content */}
      <Virtual360Tours />

      {/* Technology Info */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
              Cutting-Edge VR Technology
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Experience destinations like never before with our state-of-the-art virtual reality platform
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: '🥽',
                title: 'VR Compatible',
                description: 'Works with all major VR headsets'
              },
              {
                icon: '📱',
                title: 'Mobile Ready',
                description: 'Optimized for smartphones and tablets'
              },
              {
                icon: '🎮',
                title: 'Interactive',
                description: 'Click and explore at your own pace'
              },
              {
                icon: '🌍',
                title: 'Global Coverage',
                description: 'Tours from every continent'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-white dark:bg-gray-700 rounded-xl shadow-lg"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
