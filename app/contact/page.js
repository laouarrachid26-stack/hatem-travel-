'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams } from 'next/navigation'
import Navbar from '../../components/Navbar'
import GoogleMap from '../../components/GoogleMap'

export default function ContactPage() {
  const searchParams = useSearchParams()
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    destination: '',
    date: ''
  })

  useEffect(() => {
    const destinationParam = searchParams.get('destination')
    if (destinationParam) {
      setFormData(prev => ({ ...prev, destination: destinationParam }))
    }
  }, [searchParams])

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      // Save to database
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          destination: formData.destination,
          travelDate: formData.date
        })
      })

      const data = await response.json()

      if (data.success) {
        // Also send to WhatsApp
        const message = `Hi, I'm ${formData.name}. I'm interested in traveling to ${formData.destination} on ${formData.date}. Please contact me at ${formData.phone}.`
        const whatsappUrl = `https://wa.me/213697652005?text=${encodeURIComponent(message)}`
        window.open(whatsappUrl, '_blank')
        
        alert('✅ Booking saved successfully! Redirecting to WhatsApp...')
        setFormData({ name: '', phone: '', destination: '', date: '' })
      } else {
        // If database fails, still send to WhatsApp
        console.error('Database error:', data.error)
        const message = `Hi, I'm ${formData.name}. I'm interested in traveling to ${formData.destination} on ${formData.date}. Please contact me at ${formData.phone}.`
        const whatsappUrl = `https://wa.me/213697652005?text=${encodeURIComponent(message)}`
        window.open(whatsappUrl, '_blank')
        
        alert('✅ Redirecting to WhatsApp... (Note: Booking not saved to database)')
        setFormData({ name: '', phone: '', destination: '', date: '' })
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      // If any error, still send to WhatsApp
      const message = `Hi, I'm ${formData.name}. I'm interested in traveling to ${formData.destination} on ${formData.date}. Please contact me at ${formData.phone}.`
      const whatsappUrl = `https://wa.me/213697652005?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, '_blank')
      
      alert('✅ Redirecting to WhatsApp...')
      setFormData({ name: '', phone: '', destination: '', date: '' })
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&h=1080&fit=crop"
            alt="Contact Us"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-blue-900/80"></div>
        </div>
        <div className="container mx-auto px-6 z-10 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-4"
          >
            📞 Get In Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl"
          >
            We'd love to hear from you. Send us a message!
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl"
            >
              <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Full Name *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white" 
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Phone Number *</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white" 
                    placeholder="+213 697 65 20 05"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Destination *</label>
                  <select 
                    required
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                  >
                    <option value="">Select Destination</option>
                    <option value="Dubai, UAE">Dubai, UAE</option>
                    <option value="Paris, France">Paris, France</option>
                    <option value="Maldives">Maldives</option>
                    <option value="Tokyo, Japan">Tokyo, Japan</option>
                    <option value="Santorini, Greece">Santorini, Greece</option>
                    <option value="New York, USA">New York, USA</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Travel Date *</label>
                  <input 
                    type="date" 
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <motion.button 
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white px-6 py-4 rounded-xl font-semibold hover:shadow-lg transition-all text-lg"
                >
                  Send via WhatsApp 💬
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Info & Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Contact Info */}
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-3xl font-bold mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">📍</span>
                    </div>
                    <div className="ml-4">
                      <div className="font-semibold mb-1">Office Address</div>
                      <div className="text-white/90">123 Travel Street, Suite 456<br/>City Center, Algeria</div>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">📞</span>
                    </div>
                    <div className="ml-4">
                      <div className="font-semibold mb-1">Phone</div>
                      <div className="text-white/90">+213 697 65 20 05</div>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">✉️</span>
                    </div>
                    <div className="ml-4">
                      <div className="font-semibold mb-1">Email</div>
                      <div className="text-white/90">info@hatemtravel.com</div>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">⏰</span>
                    </div>
                    <div className="ml-4">
                      <div className="font-semibold mb-1">Working Hours</div>
                      <div className="text-white/90">Mon - Sat: 9:00 AM - 6:00 PM<br/>Sunday: Closed</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <GoogleMap />
            </motion.div>
          </div>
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
