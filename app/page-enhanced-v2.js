'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import BookingForm from '../components/BookingForm'
import TestimonialsSlider from '../components/TestimonialsSlider'
import StatsSection from '../components/StatsSection'
import GoogleMap from '../components/GoogleMap'
import Newsletter from '../components/Newsletter'
import Partners from '../components/Partners'

export default function EnhancedHome() {
  const [activeTab, setActiveTab] = useState('home')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    destination: '',
    date: ''
  })

  // Initialize AOS
  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('aos').then((AOS) => {
        AOS.init({
          duration: 1000,
          once: true,
          offset: 100,
        })
      })
    }
  }, [])

  const tabs = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'destinations', label: 'Destinations', icon: '🌍' },
    { id: 'services', label: 'Services', icon: '✨' },
    { id: 'about', label: 'About Us', icon: '👥' },
    { id: 'offers', label: 'Special Offers', icon: '🎁' },
    { id: 'contact', label: 'Contact', icon: '📞' }
  ]

  const destinations = [
    {
      name: 'Dubai, UAE',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop',
      price: '$1,200',
      duration: '5 Days / 4 Nights',
      description: 'Experience luxury shopping, modern architecture, and desert adventures.',
      category: 'international',
      rating: 4.8,
      reviews: 245
    },
    {
      name: 'Paris, France',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop',
      price: '$1,500',
      duration: '4 Days / 3 Nights',
      description: 'City of love with iconic landmarks, museums, and romantic dining.',
      category: 'international',
      rating: 4.9,
      reviews: 312
    },
    {
      name: 'Maldives',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
      price: '$2,800',
      duration: '7 Days / 6 Nights',
      description: 'Overwater bungalows, crystal clear waters, and ultimate relaxation.',
      category: 'beach',
      rating: 5.0,
      reviews: 189
    },
    {
      name: 'Tokyo, Japan',
      image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&h=400&fit=crop',
      price: '$1,800',
      duration: '6 Days / 5 Nights',
      description: 'Blend of traditional culture and cutting-edge technology.',
      category: 'international',
      rating: 4.7,
      reviews: 276
    },
    {
      name: 'Santorini, Greece',
      image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=600&h=400&fit=crop',
      price: '$1,300',
      duration: '5 Days / 4 Nights',
      description: 'Stunning sunsets, white-washed buildings, and volcanic beaches.',
      category: 'beach',
      rating: 4.8,
      reviews: 198
    },
    {
      name: 'New York, USA',
      image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=600&h=400&fit=crop',
      price: '$1,400',
      duration: '4 Days / 3 Nights',
      description: 'The city that never sleeps with world-class attractions and cuisine.',
      category: 'city',
      rating: 4.6,
      reviews: 334
    }
  ]

  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || dest.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleContactSubmit = (e) => {
    e.preventDefault()
    const message = `Hi, I'm ${formData.name}. I'm interested in traveling to ${formData.destination} on ${formData.date}. Please contact me at ${formData.phone}.`
    const whatsappUrl = `https://wa.me/213697652005?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
    
    // Show success message
    alert('Redirecting to WhatsApp...')
    setFormData({ name: '', phone: '', destination: '', date: '' })
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-12"
          >
            {/* Welcome Section */}
            <div className="text-center space-y-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.8 }}
                className="inline-block"
              >
                <div className="text-8xl mb-4">✈️</div>
              </motion.div>
              <h2 className="text-5xl md:text-6xl font-bold text-gray-800 dark:text-white mb-4">
                Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Hatem Travel</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Your trusted partner for unforgettable journeys around the world. We specialize in creating personalized travel experiences that exceed all expectations.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {[
                {
                  icon: '🌟',
                  title: 'Best Prices',
                  description: 'Competitive rates with no hidden fees. Get the best value for your money.'
                },
                {
                  icon: '🛡️',
                  title: 'Secure Booking',
                  description: 'Safe and secure payment methods. Your data is protected with us.'
                },
                {
                  icon: '🎯',
                  title: '24/7 Support',
                  description: 'Round-the-clock customer service. We\'re here whenever you need us.'
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white mt-12">
              <h3 className="text-4xl font-bold mb-4">Ready to Start Your Adventure?</h3>
              <p className="text-xl mb-8 opacity-90">Explore our destinations and find your perfect getaway</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab('destinations')}
                  className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all shadow-lg"
                >
                  Browse Destinations
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab('contact')}
                  className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all"
                >
                  Contact Us
                </motion.button>
              </div>
            </div>
          </motion.div>
        )
      
      case 'destinations':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Header */}
            <div className="text-center space-y-4">
              <h2 className="text-5xl font-bold text-gray-800 dark:text-white">Popular Destinations</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Explore our handpicked destinations with amazing deals
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
              {/* Search */}
              <div className="relative flex-1 w-full md:w-auto">
                <input
                  type="text"
                  placeholder="Search destinations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-6 py-3 pl-12 border-2 border-gray-300 dark:border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                />
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-2xl">🔍</span>
              </div>

              {/* Category Filter */}
              <div className="flex gap-2 flex-wrap">
                {['all', 'international', 'beach', 'city'].map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-6 py-2 rounded-full font-semibold transition-all ${
                      selectedCategory === category
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Destinations Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory + searchTerm}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredDestinations.map((destination, index) => (
                  <motion.div
                    key={destination.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -10 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden group"
                  >
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={destination.image}
                        alt={destination.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 px-3 py-1 rounded-full shadow-lg">
                        <span className="text-yellow-500">⭐</span>
                        <span className="font-bold ml-1">{destination.rating}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{destination.name}</h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">{destination.description}</p>
                      </div>

                      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                        <span>⏱️ {destination.duration}</span>
                        <span>💬 {destination.reviews} reviews</span>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div>
                          <span className="text-3xl font-bold text-blue-600">{destination.price}</span>
                          <span className="text-gray-500 dark:text-gray-400 text-sm ml-2">per person</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => {
                          setFormData({ ...formData, destination: destination.name })
                          setActiveTab('contact')
                        }}
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                      >
                        Book Now →
                      </button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {filteredDestinations.length === 0 && (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">No destinations found</h3>
                <p className="text-gray-600 dark:text-gray-300">Try adjusting your search or filters</p>
              </div>
            )}
          </motion.div>
        )
      
      case 'services':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-12"
          >
            {/* Header */}
            <div className="text-center space-y-4">
              <h2 className="text-5xl font-bold text-gray-800 dark:text-white">Our Services</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Comprehensive travel solutions to make your journey seamless and memorable
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: '✈️',
                  title: 'Flight Tickets',
                  description: 'Book domestic and international flights with the best deals and flexible options.',
                  features: ['Best price guarantee', '24/7 customer support', 'Flexible booking', 'Instant confirmation'],
                  color: 'from-blue-500 to-cyan-500'
                },
                {
                  icon: '🏨',
                  title: 'Hotel Reservations',
                  description: 'Find and book the perfect accommodation from budget hotels to luxury resorts.',
                  features: ['Wide selection', 'Instant booking', 'Free cancellation', 'Exclusive deals'],
                  color: 'from-purple-500 to-pink-500'
                },
                {
                  icon: '👥',
                  title: 'Group Trips',
                  description: 'Organize memorable group adventures with customized itineraries and discounts.',
                  features: ['Custom itineraries', 'Group discounts', 'Dedicated coordinator', 'Flexible planning'],
                  color: 'from-green-500 to-teal-500'
                },
                {
                  icon: '🎒',
                  title: 'Tour Packages',
                  description: 'Complete travel packages including transportation, accommodation, and guided tours.',
                  features: ['All-inclusive packages', 'Expert guides', 'Local experiences', 'Value for money'],
                  color: 'from-orange-500 to-red-500'
                },
                {
                  icon: '📄',
                  title: 'Visa Assistance',
                  description: 'Professional visa consultation and application assistance for all destinations.',
                  features: ['Document preparation', 'Application submission', 'Interview coaching', 'Fast processing'],
                  color: 'from-indigo-500 to-blue-500'
                },
                {
                  icon: '🚗',
                  title: 'Transportation',
                  description: 'Arrange airport transfers, car rentals, and local transportation services.',
                  features: ['Airport transfers', 'Car rentals', 'Local transport', 'Chauffeur services'],
                  color: 'from-yellow-500 to-orange-500'
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.03, rotate: 1 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden group"
                >
                  {/* Gradient Header */}
                  <div className={`bg-gradient-to-r ${service.color} p-8 text-center`}>
                    <div className="text-6xl mb-4">{service.icon}</div>
                    <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center">
                          <span className="text-green-500 mr-2">✓</span>
                          <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <button 
                      onClick={() => setActiveTab('contact')}
                      className="w-full mt-4 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                    >
                      Learn More
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )
      
      case 'about':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-12"
          >
            {/* Header */}
            <div className="text-center space-y-4">
              <h2 className="text-5xl font-bold text-gray-800 dark:text-white">About Hatem Travel</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Your trusted travel partner since 2010
              </p>
            </div>

            {/* Story Section */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-12 rounded-3xl">
              <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Our Story</h3>
              <div className="space-y-4 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                  Founded over 15 years ago, Hatem Travel has grown from a small local agency to a 
                  globally recognized travel partner. Our passion for exploration and commitment to 
                  excellence drives everything we do.
                </p>
                <p>
                  We believe that travel is more than just visiting places—it's about creating 
                  memories, experiencing cultures, and connecting with people from around the world.
                </p>
              </div>
            </div>

            {/* Mission, Vision, Values */}
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: '🎯',
                  title: 'Our Mission',
                  description: 'To provide exceptional travel experiences that inspire, educate, and create lasting memories for every traveler.',
                  color: 'border-blue-600'
                },
                {
                  icon: '👁️',
                  title: 'Our Vision',
                  description: 'To be the world\'s most trusted travel agency, known for innovation, personalization, and outstanding customer service.',
                  color: 'border-purple-600'
                },
                {
                  icon: '💎',
                  title: 'Our Values',
                  description: 'Integrity, excellence, innovation, and a genuine passion for helping people explore the world safely and comfortably.',
                  color: 'border-green-600'
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ y: -10 }}
                  className={`bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border-t-4 ${item.color}`}
                >
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h4 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">{item.title}</h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: '15+', label: 'Years Experience' },
                { number: '50K+', label: 'Happy Travelers' },
                { number: '100+', label: 'Destinations' },
                { number: '24/7', label: 'Support' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 rounded-2xl text-center text-white"
                >
                  <div className="text-4xl font-bold mb-2">{stat.number}</div>
                  <div className="text-sm opacity-90">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )
      
      case 'offers':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Header */}
            <div className="text-center space-y-4">
              <h2 className="text-5xl font-bold text-gray-800 dark:text-white">Special Offers</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Exclusive travel packages and limited-time deals
              </p>
            </div>

            {/* Offers Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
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
              ].map((offer, index) => (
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
                        <span className="text-gray-400 line-through text-sm">{offer.originalPrice}</span>
                        <span className="text-3xl font-bold text-blue-600 ml-2">{offer.price}</span>
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        setFormData({ ...formData, destination: offer.title })
                        setActiveTab('contact')
                      }}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                    >
                      Book This Offer →
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )
      
      case 'contact':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Header */}
            <div className="text-center space-y-4">
              <h2 className="text-5xl font-bold text-gray-800 dark:text-white">Get In Touch</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                We'd love to hear from you. Send us a message!
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl"
              >
                <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Send us a Message</h3>
                <form onSubmit={handleContactSubmit} className="space-y-6">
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
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-xl font-semibold hover:shadow-lg transition-all text-lg"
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
                  </div>
                </div>

                {/* Map */}
                <GoogleMap />
              </motion.div>
            </div>
          </motion.div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Hero />
      
      <StatsSection />
      
      {/* Tabbed Content Section */}
      <section id="home" className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-6">
          {/* Tabs Navigation */}
          <div className="flex justify-center mb-12 overflow-x-auto pb-4">
            <div className="inline-flex bg-white dark:bg-gray-800 rounded-full p-2 shadow-2xl">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Tab Content with AnimatePresence */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <BookingForm />
      <TestimonialsSlider />
      <Partners />
      <Newsletter />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-2xl">✈️</span>
                <span className="text-xl font-bold">Hatem Travel</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Your trusted partner for unforgettable travel experiences around the world.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {tabs.map((tab) => (
                  <li key={tab.id}>
                    <button 
                      onClick={() => setActiveTab(tab.id)}
                      className="text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      {tab.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Services</h4>
              <ul className="space-y-2">
                <li><span className="text-gray-400">Flight Booking</span></li>
                <li><span className="text-gray-400">Hotel Reservations</span></li>
                <li><span className="text-gray-400">Tour Packages</span></li>
                <li><span className="text-gray-400">Visa Assistance</span></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">f</a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">📷</a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors">🐦</a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">in</a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Hatem Travel. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <motion.a 
        href="https://wa.me/213697652005?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20travel%20services"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 z-50 group"
        aria-label="Contact us on WhatsApp"
      >
        <svg 
          className="w-8 h-8" 
          fill="currentColor" 
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/>
        </svg>
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold animate-pulse">
          1
        </span>
      </motion.a>
    </div>
  )
}
