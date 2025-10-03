'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import LiveDealsCounter from './LiveDealsCounter'

export default function OffersSection() {
  const [offers, setOffers] = useState([])

  useEffect(() => {
    // Load offers from localStorage
    const savedOffers = JSON.parse(localStorage.getItem('travelOffers') || '[]')
    
    // Format and limit to 3 most recent offers
    const formattedOffers = savedOffers.slice(0, 3).map(offer => ({
      title: offer.title,
      image: offer.image,
      description: offer.description,
      originalPrice: offer.originalPrice ? `$${offer.originalPrice}` : null,
      price: `$${offer.price}`,
      discount: offer.originalPrice ? `${Math.round((1 - offer.price / offer.originalPrice) * 100)}% OFF` : 'SPECIAL PRICE'
    }))
    
    setOffers(formattedOffers)
  }, [])

  if (offers.length === 0) {
    return null // Don't show section if no offers
  }

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            🎁 <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">Special Offers</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Don't miss out on these exclusive travel deals and packages
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {offers.map((offer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden group"
            >
              {/* Image with Discount Badge */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                  {offer.discount}
                </div>
                <div className="absolute top-4 left-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                  NEW
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">{offer.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">{offer.description}</p>
                
                {/* Live Deals Counter */}
                <LiveDealsCounter offer={offer} />

                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div>
                    {offer.originalPrice && (
                      <span className="text-gray-400 line-through text-sm">{offer.originalPrice}</span>
                    )}
                    <span className={`text-2xl font-bold text-blue-600 ${offer.originalPrice ? 'ml-2' : ''}`}>{offer.price}</span>
                  </div>
                </div>

                <Link href={`/contact?destination=${encodeURIComponent(offer.title)}`}>
                  <button className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white px-4 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                    Book Now →
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Offers Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <Link href="/offers">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transition-all duration-300"
            >
              View All Offers →
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
