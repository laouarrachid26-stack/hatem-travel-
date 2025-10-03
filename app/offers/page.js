'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Navbar from '../../components/Navbar'

export default function OffersPage() {
  const [offers, setOffers] = useState([])

  // Static default offers
  const defaultOffers = [
    {
      title: 'Dubai Luxury Escape',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop',
      description: '5 nights in a 5-star hotel with breakfast, city tour, and desert safari included.',
      originalPrice: '$2,000',
      price: '$1,400',
      discount: '30% OFF',
      badge: 'HOT DEAL'
    },
    {
      title: 'Paris Romance Package',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop',
      description: '4 nights with Eiffel Tower dinner, Seine river cruise, and museum passes.',
      originalPrice: '$2,400',
      price: '$1,800',
      discount: '25% OFF',
      badge: 'POPULAR'
    },
    {
      title: 'Maldives Paradise',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
      description: '7 nights in overwater villa with all-inclusive dining and water sports.',
      originalPrice: '$5,000',
      price: '$3,000',
      discount: '40% OFF',
      badge: 'BEST VALUE'
    },
    {
      title: 'Tokyo Adventure',
      image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&h=400&fit=crop',
      description: '6 nights with cultural tours, sumo wrestling, and Mount Fuji day trip.',
      originalPrice: '$2,500',
      price: '$2,000',
      discount: '20% OFF',
      badge: 'NEW'
    },
    {
      title: 'Santorini Getaway',
      image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=600&h=400&fit=crop',
      description: '5 nights with sunset cruise, wine tasting, and volcano tour included.',
      originalPrice: '$2,200',
      price: '$1,430',
      discount: '35% OFF',
      badge: 'LIMITED'
    },
    {
      title: 'New York City Break',
      image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=600&h=400&fit=crop',
      description: '4 nights with Broadway show, Statue of Liberty, and city pass included.',
      originalPrice: '$1,800',
      price: '$1,530',
      discount: '15% OFF',
      badge: 'TRENDING'
    }
  ]

  useEffect(() => {
    // Load offers from localStorage and combine with default offers
    const savedOffers = JSON.parse(localStorage.getItem('travelOffers') || '[]')
    
    // Format saved offers to match the expected structure
    const formattedSavedOffers = savedOffers.map(offer => ({
      title: offer.title,
      image: offer.image,
      description: offer.description,
      originalPrice: offer.originalPrice ? `$${offer.originalPrice}` : null,
      price: `$${offer.price}`,
      discount: offer.originalPrice ? `${Math.round((1 - offer.price / offer.originalPrice) * 100)}% OFF` : 'SPECIAL PRICE',
      badge: 'NEW'
    }))
    
    // Combine default offers with saved offers (saved offers first to show them prominently)
    setOffers([...formattedSavedOffers, ...defaultOffers])
  }, [])

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&h=1080&fit=crop"
            alt="Special Offers"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-red-900/80 to-orange-900/80"></div>
        </div>
        <div className="container mx-auto px-6 z-10 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-4"
          >
            🎁 Special Offers
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl"
          >
            Exclusive travel packages and limited-time deals
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-6">
          {/* Offers Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offers.map((offer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden group"
              >
                {/* Image with Badges */}
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    {offer.discount}
                  </div>
                  <div className="absolute top-4 left-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    {offer.badge}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{offer.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{offer.description}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div>
                      {offer.originalPrice && (
                        <span className="text-gray-400 line-through text-sm">{offer.originalPrice}</span>
                      )}
                      <span className={`text-3xl font-bold text-blue-600 ${offer.originalPrice ? 'ml-2' : ''}`}>{offer.price}</span>
                    </div>
                  </div>

                  <Link href={`/contact?destination=${encodeURIComponent(offer.title)}`}>
                    <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                      Book This Offer →
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16 bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl p-12 text-center text-white"
          >
            <h3 className="text-4xl font-bold mb-4">Don't Miss Out!</h3>
            <p className="text-xl mb-8 opacity-90">These offers are available for a limited time only</p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all shadow-lg"
              >
                Book Now
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* WhatsApp Button */}
      <motion.a 
        href="https://wa.me/213697652005?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20travel%20services"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 z-50"
        aria-label="Contact us on WhatsApp"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/>
        </svg>
      </motion.a>
    </div>
  )
}
