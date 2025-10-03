'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function SmartTripSuggestions() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [recommendations, setRecommendations] = useState([])
  const [showResults, setShowResults] = useState(false)

  const questions = [
    {
      id: 'budget',
      question: 'What\'s your travel budget?',
      icon: '💰',
      options: [
        { value: 'budget', label: 'Budget-friendly ($500-$1000)', emoji: '💵' },
        { value: 'moderate', label: 'Moderate ($1000-$2500)', emoji: '💳' },
        { value: 'luxury', label: 'Luxury ($2500+)', emoji: '💎' }
      ]
    },
    {
      id: 'duration',
      question: 'How long is your ideal trip?',
      icon: '📅',
      options: [
        { value: 'short', label: 'Weekend getaway (2-3 days)', emoji: '⚡' },
        { value: 'medium', label: 'Week-long adventure (4-7 days)', emoji: '🗓️' },
        { value: 'long', label: 'Extended vacation (8+ days)', emoji: '🏖️' }
      ]
    },
    {
      id: 'activity',
      question: 'What type of activities do you prefer?',
      icon: '🎯',
      options: [
        { value: 'relaxation', label: 'Relaxation & wellness', emoji: '🧘‍♀️' },
        { value: 'adventure', label: 'Adventure & outdoor activities', emoji: '🏔️' },
        { value: 'culture', label: 'Cultural experiences & history', emoji: '🏛️' },
        { value: 'nightlife', label: 'Nightlife & entertainment', emoji: '🎉' }
      ]
    },
    {
      id: 'climate',
      question: 'What\'s your preferred climate?',
      icon: '🌤️',
      options: [
        { value: 'tropical', label: 'Tropical & warm', emoji: '🌴' },
        { value: 'temperate', label: 'Mild & temperate', emoji: '🌸' },
        { value: 'cold', label: 'Cool & crisp', emoji: '❄️' },
        { value: 'desert', label: 'Dry & sunny', emoji: '🏜️' }
      ]
    },
    {
      id: 'accommodation',
      question: 'What type of accommodation do you prefer?',
      icon: '🏨',
      options: [
        { value: 'hotel', label: 'Luxury hotels & resorts', emoji: '🏨' },
        { value: 'boutique', label: 'Boutique & unique stays', emoji: '🏡' },
        { value: 'budget', label: 'Budget-friendly options', emoji: '🏠' }
      ]
    }
  ]

  const destinations = {
    'budget-short-relaxation-tropical-budget': {
      name: 'Antalya, Turkey',
      image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=600&h=400&fit=crop',
      price: '$650',
      description: 'Beautiful beaches, affordable luxury, and rich history.',
      highlights: ['Mediterranean beaches', 'Historic old town', 'Affordable spas', 'Turkish cuisine']
    },
    'moderate-medium-culture-temperate-hotel': {
      name: 'Prague, Czech Republic',
      image: 'https://images.unsplash.com/photo-1541849546-216549ae216d?w=600&h=400&fit=crop',
      price: '$1,200',
      description: 'Fairy-tale architecture, rich history, and vibrant culture.',
      highlights: ['Medieval architecture', 'Castle tours', 'Beer culture', 'Affordable luxury']
    },
    'luxury-long-adventure-cold-hotel': {
      name: 'Swiss Alps, Switzerland',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
      price: '$3,500',
      description: 'World-class skiing, breathtaking mountains, and luxury resorts.',
      highlights: ['Alpine skiing', 'Mountain hiking', 'Luxury chalets', 'Scenic railways']
    },
    'moderate-medium-nightlife-temperate-boutique': {
      name: 'Barcelona, Spain',
      image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=600&h=400&fit=crop',
      price: '$1,400',
      description: 'Vibrant nightlife, stunning architecture, and Mediterranean charm.',
      highlights: ['Gaudí architecture', 'Beach clubs', 'Tapas culture', 'Art museums']
    },
    'budget-short-culture-desert-budget': {
      name: 'Marrakech, Morocco',
      image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=600&h=400&fit=crop',
      price: '$750',
      description: 'Exotic markets, stunning palaces, and authentic culture.',
      highlights: ['Medina souks', 'Majorelle Garden', 'Traditional riads', 'Desert excursions']
    },
    'luxury-long-relaxation-tropical-hotel': {
      name: 'Maldives',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
      price: '$4,200',
      description: 'Overwater villas, pristine beaches, and ultimate luxury.',
      highlights: ['Overwater bungalows', 'Private beaches', 'World-class spas', 'Diving & snorkeling']
    }
  }

  const defaultDestinations = [
    {
      name: 'Dubai, UAE',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop',
      price: '$1,800',
      description: 'Modern luxury meets traditional culture in this desert oasis.',
      highlights: ['Luxury shopping', 'Desert safaris', 'Modern architecture', 'Fine dining']
    },
    {
      name: 'Paris, France',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop',
      price: '$1,600',
      description: 'The city of love with world-class art, cuisine, and romance.',
      highlights: ['Iconic landmarks', 'Art museums', 'French cuisine', 'Romantic atmosphere']
    },
    {
      name: 'Tokyo, Japan',
      image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&h=400&fit=crop',
      price: '$2,100',
      description: 'Where ancient traditions blend seamlessly with cutting-edge technology.',
      highlights: ['Traditional temples', 'Modern technology', 'Unique cuisine', 'Cultural experiences']
    }
  ]

  const handleAnswer = (questionId, answer) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }))
    
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      generateRecommendations({ ...answers, [questionId]: answer })
    }
  }

  const generateRecommendations = (userAnswers) => {
    // Create a key based on user answers
    const key = Object.values(userAnswers).join('-')
    
    // Try to find exact match
    let matchedDestinations = []
    const exactMatch = destinations[key]
    
    if (exactMatch) {
      matchedDestinations.push(exactMatch)
    }
    
    // Find partial matches based on individual preferences
    Object.entries(destinations).forEach(([destKey, destination]) => {
      if (destKey !== key && !matchedDestinations.includes(destination)) {
        const destAnswers = destKey.split('-')
        const userAnswerValues = Object.values(userAnswers)
        
        // Calculate match score
        let matchScore = 0
        destAnswers.forEach((answer, index) => {
          if (userAnswerValues[index] === answer) {
            matchScore++
          }
        })
        
        // If at least 3 out of 5 criteria match, include it
        if (matchScore >= 3) {
          matchedDestinations.push({ ...destination, matchScore })
        }
      }
    })
    
    // If no good matches, show default destinations
    if (matchedDestinations.length === 0) {
      matchedDestinations = defaultDestinations
    }
    
    // Sort by match score (if available) and limit to 3
    matchedDestinations.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))
    setRecommendations(matchedDestinations.slice(0, 3))
    setShowResults(true)
  }

  const resetQuiz = () => {
    setCurrentStep(0)
    setAnswers({})
    setRecommendations([])
    setShowResults(false)
  }

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      // Remove the answer for the current question
      const currentQuestionId = questions[currentStep].id
      const newAnswers = { ...answers }
      delete newAnswers[currentQuestionId]
      setAnswers(newAnswers)
    }
  }

  if (showResults) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            🎯 Your Perfect Destinations
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Based on your preferences, here are our top recommendations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {recommendations.map((destination, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-700 dark:to-gray-600 rounded-xl shadow-lg overflow-hidden"
            >
              <div className="relative h-48">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full font-bold">
                  {destination.price}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                  {destination.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {destination.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  {destination.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                      <span className="text-green-500 mr-2">✓</span>
                      {highlight}
                    </div>
                  ))}
                </div>
                
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                  Book This Trip →
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={resetQuiz}
            className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-full font-semibold transition-colors"
          >
            Take Quiz Again
          </button>
        </div>
      </div>
    )
  }

  const currentQuestion = questions[currentStep]
  const progress = ((currentStep + 1) / questions.length) * 100

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          🧭 Smart Trip Finder
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Answer a few questions to get personalized destination recommendations
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
          <span>Question {currentStep + 1} of {questions.length}</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full"
          />
        </div>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">{currentQuestion.icon}</div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              {currentQuestion.question}
            </h3>
          </div>

          <div className="space-y-4">
            {currentQuestion.options.map((option, index) => (
              <motion.button
                key={option.value}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(currentQuestion.id, option.value)}
                className="w-full p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-300 text-left group"
              >
                <div className="flex items-center">
                  <span className="text-3xl mr-4">{option.emoji}</span>
                  <span className="text-lg font-semibold text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {option.label}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button
          onClick={goBack}
          disabled={currentStep === 0}
          className={`px-6 py-3 rounded-full font-semibold transition-all ${
            currentStep === 0
              ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
              : 'bg-gray-600 hover:bg-gray-700 text-white'
          }`}
        >
          ← Back
        </button>
        
        <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
          Click any option to continue
        </div>
      </div>
    </div>
  )
}
