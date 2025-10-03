'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function TripCostCalculator() {
  const [formData, setFormData] = useState({
    destination: '',
    travelers: 1,
    duration: 3,
    accommodation: 'standard',
    transport: 'economy',
    activities: 'basic'
  })
  const [estimatedCost, setEstimatedCost] = useState(0)
  const [breakdown, setBreakdown] = useState({})

  const destinations = [
    { name: 'Dubai, UAE', basePrice: 800 },
    { name: 'Paris, France', basePrice: 900 },
    { name: 'Tokyo, Japan', basePrice: 1000 },
    { name: 'Istanbul, Turkey', basePrice: 600 },
    { name: 'London, UK', basePrice: 950 },
    { name: 'Rome, Italy', basePrice: 700 },
    { name: 'Barcelona, Spain', basePrice: 650 },
    { name: 'Amsterdam, Netherlands', basePrice: 750 }
  ]

  const accommodationMultipliers = {
    budget: { multiplier: 0.7, label: 'Budget Hotels' },
    standard: { multiplier: 1.0, label: 'Standard Hotels' },
    luxury: { multiplier: 1.8, label: 'Luxury Hotels' },
    premium: { multiplier: 2.5, label: 'Premium Resorts' }
  }

  const transportMultipliers = {
    economy: { multiplier: 1.0, label: 'Economy Class' },
    business: { multiplier: 1.6, label: 'Business Class' },
    first: { multiplier: 2.2, label: 'First Class' }
  }

  const activityMultipliers = {
    basic: { multiplier: 1.0, label: 'Basic Sightseeing' },
    standard: { multiplier: 1.3, label: 'Standard Tours' },
    premium: { multiplier: 1.7, label: 'Premium Experiences' }
  }

  useEffect(() => {
    calculateCost()
  }, [formData])

  const calculateCost = () => {
    const selectedDestination = destinations.find(d => d.name === formData.destination)
    if (!selectedDestination) {
      setEstimatedCost(0)
      setBreakdown({})
      return
    }

    const basePrice = selectedDestination.basePrice
    const accommodationCost = basePrice * accommodationMultipliers[formData.accommodation].multiplier
    const transportCost = basePrice * 0.4 * transportMultipliers[formData.transport].multiplier
    const activityCost = basePrice * 0.3 * activityMultipliers[formData.activities].multiplier
    
    const dailyCost = accommodationCost + (activityCost / formData.duration)
    const totalTransport = transportCost * formData.travelers
    const totalDaily = dailyCost * formData.duration * formData.travelers
    
    const total = totalTransport + totalDaily
    
    setEstimatedCost(Math.round(total))
    setBreakdown({
      accommodation: Math.round(accommodationCost * formData.duration * formData.travelers),
      transport: Math.round(totalTransport),
      activities: Math.round(activityCost * formData.travelers),
      dailyAverage: Math.round(total / formData.duration / formData.travelers)
    })
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          💰 Trip Cost Calculator
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Get an instant estimate for your dream vacation
        </p>
      </div>

      <div className="space-y-6">
        {/* Destination */}
        <div>
          <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
            Destination
          </label>
          <select
            value={formData.destination}
            onChange={(e) => handleInputChange('destination', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
          >
            <option value="">Select a destination</option>
            {destinations.map(dest => (
              <option key={dest.name} value={dest.name}>{dest.name}</option>
            ))}
          </select>
        </div>

        {/* Travelers and Duration */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Number of Travelers
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={formData.travelers}
              onChange={(e) => handleInputChange('travelers', parseInt(e.target.value))}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Duration (Days)
            </label>
            <input
              type="number"
              min="1"
              max="30"
              value={formData.duration}
              onChange={(e) => handleInputChange('duration', parseInt(e.target.value))}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>

        {/* Accommodation */}
        <div>
          <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
            Accommodation Type
          </label>
          <select
            value={formData.accommodation}
            onChange={(e) => handleInputChange('accommodation', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
          >
            {Object.entries(accommodationMultipliers).map(([key, value]) => (
              <option key={key} value={key}>{value.label}</option>
            ))}
          </select>
        </div>

        {/* Transport and Activities */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Flight Class
            </label>
            <select
              value={formData.transport}
              onChange={(e) => handleInputChange('transport', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
            >
              {Object.entries(transportMultipliers).map(([key, value]) => (
                <option key={key} value={key}>{value.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Activities Level
            </label>
            <select
              value={formData.activities}
              onChange={(e) => handleInputChange('activities', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
            >
              {Object.entries(activityMultipliers).map(([key, value]) => (
                <option key={key} value={key}>{value.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      {estimatedCost > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-xl"
        >
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              Estimated Total Cost
            </h3>
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              ${estimatedCost.toLocaleString()}
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
              For {formData.travelers} traveler{formData.travelers > 1 ? 's' : ''} • {formData.duration} days
            </p>
          </div>

          {/* Cost Breakdown */}
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Accommodation:</span>
                <span className="font-semibold text-gray-800 dark:text-white">${breakdown.accommodation?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Transport:</span>
                <span className="font-semibold text-gray-800 dark:text-white">${breakdown.transport?.toLocaleString()}</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Activities:</span>
                <span className="font-semibold text-gray-800 dark:text-white">${breakdown.activities?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Daily Average:</span>
                <span className="font-semibold text-gray-800 dark:text-white">${breakdown.dailyAverage?.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
              Book This Trip →
            </button>
          </div>
        </motion.div>
      )}
    </div>
  )
}
