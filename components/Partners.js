'use client'

import { motion } from 'framer-motion'

export default function Partners() {
  const partners = [
    { name: 'Emirates', logo: '🛫' },
    { name: 'Qatar Airways', logo: '✈️' },
    { name: 'Marriott', logo: '🏨' },
    { name: 'Hilton', logo: '🏢' },
    { name: 'Booking.com', logo: '🌐' },
    { name: 'Expedia', logo: '🗺️' },
  ]

  const trustBadges = [
    { icon: '🔒', text: 'Secure Payments' },
    { icon: '✅', text: 'Verified Agency' },
    { icon: '🏆', text: 'Award Winning' },
    { icon: '💯', text: 'Best Price Guarantee' },
  ]

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        {/* Partners */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Our Trusted Partners
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-12">
            We work with the world's leading travel brands
          </p>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center justify-center p-6 bg-white dark:bg-gray-700 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-2">{partner.logo}</div>
                <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  {partner.name}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges.map((badge, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center justify-center p-6 bg-white dark:bg-gray-700 rounded-xl shadow-md"
              >
                <div className="text-4xl mb-3">{badge.icon}</div>
                <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 text-center">
                  {badge.text}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
