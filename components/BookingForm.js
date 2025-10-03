'use client'

import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function BookingForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (data) => {
    // Create booking object with unique ID and timestamp
    const booking = {
      id: Date.now().toString(),
      ...data,
      status: 'pending',
      submittedAt: new Date().toISOString(),
      confirmationNumber: `HT${Date.now().toString().slice(-6)}`
    }

    // Get existing bookings from localStorage
    const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]')
    
    // Add new booking
    const updatedBookings = [booking, ...existingBookings]
    
    // Save to localStorage
    localStorage.setItem('bookings', JSON.stringify(updatedBookings))
    
    console.log('Booking saved:', booking)
    setSubmitted(true)
    
    setTimeout(() => {
      setSubmitted(false)
      reset()
    }, 5000)
  }

  return (
    <section id="booking" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Book Your Dream Trip
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Fill out the form below and our travel experts will contact you within 24 hours
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 md:p-12"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                  Full Name *
                </label>
                <input
                  {...register('fullName', { required: 'Full name is required' })}
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                  placeholder="John Doe"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                  Email Address *
                </label>
                <input
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                  Phone Number *
                </label>
                <input
                  {...register('phone', {
                    required: 'Phone number is required',
                    pattern: {
                      value: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/,
                      message: 'Invalid phone number'
                    }
                  })}
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                  placeholder="+213 697 65 20 05"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                )}
              </div>

              {/* Destination */}
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                  Destination *
                </label>
                <select
                  {...register('destination', { required: 'Please select a destination' })}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                >
                  <option value="">Select destination</option>
                  <option value="dubai">Dubai, UAE</option>
                  <option value="paris">Paris, France</option>
                  <option value="maldives">Maldives</option>
                  <option value="tokyo">Tokyo, Japan</option>
                  <option value="santorini">Santorini, Greece</option>
                  <option value="newyork">New York, USA</option>
                  <option value="other">Other (specify in message)</option>
                </select>
                {errors.destination && (
                  <p className="text-red-500 text-sm mt-1">{errors.destination.message}</p>
                )}
              </div>

              {/* Number of People */}
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                  Number of Travelers *
                </label>
                <input
                  {...register('numberOfPeople', {
                    required: 'Number of travelers is required',
                    min: { value: 1, message: 'At least 1 traveler required' },
                    max: { value: 20, message: 'Maximum 20 travelers' }
                  })}
                  type="number"
                  min="1"
                  max="20"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                  placeholder="2"
                />
                {errors.numberOfPeople && (
                  <p className="text-red-500 text-sm mt-1">{errors.numberOfPeople.message}</p>
                )}
              </div>

              {/* Travel Date */}
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                  Preferred Travel Date *
                </label>
                <input
                  {...register('travelDate', {
                    required: 'Travel date is required',
                    validate: (value) => {
                      const selectedDate = new Date(value)
                      const today = new Date()
                      today.setHours(0, 0, 0, 0)
                      return selectedDate >= today || 'Date must be in the future'
                    }
                  })}
                  type="date"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                />
                {errors.travelDate && (
                  <p className="text-red-500 text-sm mt-1">{errors.travelDate.message}</p>
                )}
              </div>
            </div>

            {/* Special Requests */}
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Special Requests or Questions
              </label>
              <textarea
                {...register('message')}
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                placeholder="Tell us about any special requirements, preferences, or questions..."
              ></textarea>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-2xl"
            >
              Submit Booking Request
            </motion.button>
          </form>

          {/* Success Message */}
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-6 bg-green-100 dark:bg-green-900 border border-green-400 dark:border-green-600 text-green-700 dark:text-green-200 rounded-lg text-center"
            >
              <div className="text-4xl mb-3">🎉</div>
              <h3 className="text-xl font-bold mb-2">Booking Request Submitted!</h3>
              <p className="mb-2">✅ Thank you! Your booking request has been submitted successfully.</p>
              <p className="text-sm opacity-80">Our travel experts will review your request and contact you within 24 hours.</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
