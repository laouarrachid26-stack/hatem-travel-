'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function VideoTestimonials() {
  const [selectedVideo, setSelectedVideo] = useState(null)

  const testimonials = [
    {
      id: 1,
      name: "Sarah Ahmed",
      location: "Algiers, Algeria",
      destination: "Dubai, UAE",
      thumbnail: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Demo video
      rating: 5,
      quote: "Hatem Travel made our Dubai trip absolutely magical! Every detail was perfect.",
      duration: "2:15"
    },
    {
      id: 2,
      name: "Mohamed Benali",
      location: "Oran, Algeria",
      destination: "Paris, France",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Demo video
      rating: 5,
      quote: "Professional service from start to finish. Our Paris honeymoon was unforgettable!",
      duration: "1:45"
    },
    {
      id: 3,
      name: "Amina Khelifi",
      location: "Constantine, Algeria",
      destination: "Istanbul, Turkey",
      thumbnail: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Demo video
      rating: 5,
      quote: "Amazing cultural experience in Istanbul. The guides were knowledgeable and friendly.",
      duration: "3:20"
    },
    {
      id: 4,
      name: "Youssef Mansouri",
      location: "Annaba, Algeria",
      destination: "Rome, Italy",
      thumbnail: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Demo video
      rating: 5,
      quote: "Rome was incredible! The historical tours exceeded all our expectations.",
      duration: "2:30"
    }
  ]

  const closeModal = () => {
    setSelectedVideo(null)
  }

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            🎥 <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Customer Stories</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Hear directly from our travelers about their amazing experiences around the world
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden cursor-pointer group"
              onClick={() => setSelectedVideo(testimonial)}
            >
              {/* Video Thumbnail */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={testimonial.thumbnail}
                  alt={testimonial.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center group-hover:bg-opacity-30 transition-all duration-300">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center shadow-lg"
                  >
                    <svg className="w-6 h-6 text-purple-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </motion.div>
                </div>

                {/* Duration Badge */}
                <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm font-semibold">
                  {testimonial.duration}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <img
                    src={testimonial.thumbnail}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-3"
                  />
                  <div>
                    <h3 className="font-bold text-gray-800 dark:text-white">{testimonial.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.location}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">⭐</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-3">
                  "{testimonial.quote}"
                </p>

                {/* Destination */}
                <div className="flex items-center text-sm text-purple-600 dark:text-purple-400 font-semibold">
                  <span className="mr-1">✈️</span>
                  {testimonial.destination}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Modal */}
        <AnimatePresence>
          {selectedVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
              onClick={closeModal}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden max-w-4xl w-full max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                  <div className="flex items-center">
                    <img
                      src={selectedVideo.thumbnail}
                      alt={selectedVideo.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white">{selectedVideo.name}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{selectedVideo.destination} Experience</p>
                    </div>
                  </div>
                  <button
                    onClick={closeModal}
                    className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-2xl"
                  >
                    ×
                  </button>
                </div>

                {/* Video Player */}
                <div className="aspect-video">
                  <iframe
                    src={selectedVideo.videoUrl}
                    title={`${selectedVideo.name} testimonial`}
                    className="w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>

                {/* Modal Footer */}
                <div className="p-6 bg-gray-50 dark:bg-gray-700">
                  <p className="text-gray-700 dark:text-gray-300 italic mb-4">
                    "{selectedVideo.quote}"
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      {[...Array(selectedVideo.rating)].map((_, i) => (
                        <span key={i} className="text-yellow-400 text-lg">⭐</span>
                      ))}
                      <span className="ml-2 text-gray-600 dark:text-gray-400">({selectedVideo.rating}/5)</span>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{selectedVideo.location}</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
