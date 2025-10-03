'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Virtual360Tours() {
  const [selectedTour, setSelectedTour] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const tours = [
    {
      id: 1,
      destination: 'Burj Khalifa, Dubai',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=300&h=200&fit=crop',
      description: 'Experience breathtaking views from the world\'s tallest building',
      tourUrl: 'https://www.google.com/maps/@25.1972,55.2744,3a,75y,90t/data=!3m8!1e1!3m6!1sAF1QipPZ8XZZ_example',
      highlights: ['148th floor observation deck', '360° city views', 'Sunset experience', 'Interactive displays'],
      duration: '15 min virtual tour',
      category: 'Architecture'
    },
    {
      id: 2,
      destination: 'Louvre Museum, Paris',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1566139884456-c9b0b8b5b4a4?w=300&h=200&fit=crop',
      description: 'Walk through the world\'s most famous art museum virtually',
      tourUrl: 'https://www.louvre.fr/en/online-tours',
      highlights: ['Mona Lisa gallery', 'Egyptian antiquities', 'Greek sculptures', 'Napoleon apartments'],
      duration: '25 min virtual tour',
      category: 'Culture'
    },
    {
      id: 3,
      destination: 'Santorini Sunset, Greece',
      image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=600&h=400&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=300&h=200&fit=crop',
      description: 'Watch the famous Santorini sunset from Oia village',
      tourUrl: 'https://www.google.com/maps/@36.4618,25.3753,3a,75y,270h,90t/data=!3m8!1e1!3m6!1sAF1QipExample',
      highlights: ['Blue-domed churches', 'Cliffside views', 'Traditional architecture', 'Aegean Sea panorama'],
      duration: '12 min virtual tour',
      category: 'Nature'
    },
    {
      id: 4,
      destination: 'Machu Picchu, Peru',
      image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=600&h=400&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=300&h=200&fit=crop',
      description: 'Explore the ancient Incan citadel in the Andes mountains',
      tourUrl: 'https://www.google.com/maps/@-13.1631,-72.5450,3a,75y,90t/data=!3m8!1e1!3m6!1sAF1QipExample',
      highlights: ['Temple of the Sun', 'Huayna Picchu views', 'Incan architecture', 'Mountain landscapes'],
      duration: '20 min virtual tour',
      category: 'History'
    },
    {
      id: 5,
      destination: 'Tokyo Shibuya Crossing',
      image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&h=400&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=300&h=200&fit=crop',
      description: 'Experience the world\'s busiest pedestrian crossing',
      tourUrl: 'https://www.google.com/maps/@35.6598,139.7006,3a,75y,90t/data=!3m8!1e1!3m6!1sAF1QipExample',
      highlights: ['Hachiko statue', 'Neon lights', 'Urban energy', 'Street culture'],
      duration: '10 min virtual tour',
      category: 'Urban'
    },
    {
      id: 6,
      destination: 'Great Barrier Reef, Australia',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=300&h=200&fit=crop',
      description: 'Dive into the underwater world of the Great Barrier Reef',
      tourUrl: 'https://www.google.com/maps/@-16.2839,145.7781,3a,75y,90t/data=!3m8!1e1!3m6!1sAF1QipExample',
      highlights: ['Coral formations', 'Tropical fish', 'Marine life', 'Crystal clear waters'],
      duration: '18 min virtual tour',
      category: 'Nature'
    }
  ]

  const categories = ['All', 'Architecture', 'Culture', 'Nature', 'History', 'Urban']
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredTours = selectedCategory === 'All' 
    ? tours 
    : tours.filter(tour => tour.category === selectedCategory)

  const openTour = (tour) => {
    setIsLoading(true)
    setSelectedTour(tour)
    
    // Simulate loading time
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }

  const closeTour = () => {
    setSelectedTour(null)
    setIsLoading(false)
  }

  return (
    <section className="py-20 bg-gradient-to-b from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            🌐 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Virtual 360° Tours</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Explore destinations from the comfort of your home with immersive virtual reality experiences
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:shadow-md'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Tours Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTours.map((tour, index) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden group cursor-pointer"
              onClick={() => openTour(tour)}
            >
              {/* Image with VR Overlay */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.destination}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* VR Icon Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center group-hover:bg-opacity-30 transition-all duration-300">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-20 h-20 bg-white bg-opacity-90 rounded-full flex items-center justify-center shadow-lg"
                  >
                    <div className="text-3xl">🥽</div>
                  </motion.div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {tour.category}
                </div>

                {/* Duration Badge */}
                <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm font-semibold">
                  {tour.duration}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                  {tour.destination}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                  {tour.description}
                </p>

                {/* Highlights */}
                <div className="space-y-1 mb-4">
                  {tour.highlights.slice(0, 2).map((highlight, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                      <span className="text-blue-500 mr-2">✓</span>
                      {highlight}
                    </div>
                  ))}
                  {tour.highlights.length > 2 && (
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      +{tour.highlights.length - 2} more highlights
                    </div>
                  )}
                </div>

                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                  🥽 Start Virtual Tour
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Virtual Tour Modal */}
        <AnimatePresence>
          {selectedTour && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
              onClick={closeTour}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden max-w-6xl w-full max-h-[90vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{selectedTour.destination}</h3>
                    <p className="text-gray-600 dark:text-gray-400">Virtual 360° Experience</p>
                  </div>
                  <button
                    onClick={closeTour}
                    className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-3xl"
                  >
                    ×
                  </button>
                </div>

                {/* Tour Content */}
                <div className="flex-1 flex">
                  {/* Main Tour Area */}
                  <div className="flex-1 bg-gray-100 dark:bg-gray-700 flex items-center justify-center relative">
                    {isLoading ? (
                      <div className="text-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"
                        />
                        <p className="text-gray-600 dark:text-gray-300">Loading virtual tour...</p>
                      </div>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-8xl mb-4">🥽</div>
                          <h4 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                            Virtual Tour Ready
                          </h4>
                          <p className="text-gray-600 dark:text-gray-300 mb-6">
                            Click below to start your immersive 360° experience
                          </p>
                          <button
                            onClick={() => window.open(selectedTour.tourUrl, '_blank')}
                            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                          >
                            🚀 Launch Full Experience
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Tour Info Sidebar */}
                  <div className="w-80 p-6 bg-gray-50 dark:bg-gray-700 overflow-y-auto">
                    <img
                      src={selectedTour.thumbnail}
                      alt={selectedTour.destination}
                      className="w-full h-32 object-cover rounded-lg mb-4"
                    />
                    
                    <h4 className="font-bold text-gray-800 dark:text-white mb-2">Tour Highlights</h4>
                    <div className="space-y-2 mb-6">
                      {selectedTour.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                          <span className="text-blue-500 mr-2">✓</span>
                          {highlight}
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <span className="mr-2">⏱️</span>
                        {selectedTour.duration}
                      </div>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <span className="mr-2">🏷️</span>
                        {selectedTour.category}
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-600">
                      <button className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors mb-3">
                        📅 Book Real Trip
                      </button>
                      <button className="w-full bg-gray-600 hover:bg-gray-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors">
                        💾 Save for Later
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white"
        >
          <h3 className="text-4xl font-bold mb-4">Ready to Visit for Real?</h3>
          <p className="text-xl mb-8 opacity-90">Turn your virtual experience into an actual adventure</p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all shadow-lg">
            Plan Your Trip Now →
          </button>
        </motion.div>
      </div>
    </section>
  )
}
