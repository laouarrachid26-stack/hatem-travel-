'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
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
    { id: 'home', label: 'Home' },
    { id: 'destinations', label: 'Destinations' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Us' },
    { id: 'offers', label: 'Offers' },
    { id: 'contact', label: 'Contact Us' }
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-6" data-aos="fade-up">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">Welcome to Hatem Travel</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=500&fit=crop" 
                  alt="Travel" 
                  className="rounded-lg shadow-lg w-full h-64 object-cover"
                />
              </div>
              <div className="space-y-4">
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  Discover the world with Hatem Travel, your trusted partner for unforgettable journeys. 
                  We specialize in creating personalized travel experiences that exceed expectations.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  From exotic destinations to cultural immersions, we handle every detail with care and professionalism.
                </p>
              </div>
            </div>
          </div>
        )
      
      case 'destinations':
        return (
          <div className="space-y-6" data-aos="fade-up" id="destinations">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">Popular Destinations</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Explore our most popular travel destinations with amazing deals and experiences
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: 'Dubai, UAE',
                  image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop',
                  price: '$1,200',
                  duration: '5 Days / 4 Nights',
                  description: 'Experience luxury shopping, modern architecture, and desert adventures.'
                },
                {
                  name: 'Paris, France',
                  image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop',
                  price: '$1,500',
                  duration: '4 Days / 3 Nights',
                  description: 'City of love with iconic landmarks, museums, and romantic dining.'
                },
                {
                  name: 'Maldives',
                  image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
                  price: '$2,800',
                  duration: '7 Days / 6 Nights',
                  description: 'Overwater bungalows, crystal clear waters, and ultimate relaxation.'
                },
                {
                  name: 'Tokyo, Japan',
                  image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&h=400&fit=crop',
                  price: '$1,800',
                  duration: '6 Days / 5 Nights',
                  description: 'Blend of traditional culture and cutting-edge technology.'
                },
                {
                  name: 'Santorini, Greece',
                  image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=600&h=400&fit=crop',
                  price: '$1,300',
                  duration: '5 Days / 4 Nights',
                  description: 'Stunning sunsets, white-washed buildings, and volcanic beaches.'
                },
                {
                  name: 'New York, USA',
                  image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=600&h=400&fit=crop',
                  price: '$1,400',
                  duration: '4 Days / 3 Nights',
                  description: 'The city that never sleeps with world-class attractions and cuisine.'
                }
              ].map((destination, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
                >
                  <img 
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{destination.name}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      {destination.description}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-2xl font-bold text-blue-600">{destination.price}</span>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{destination.duration}</p>
                      </div>
                    </div>
                    <button 
                      className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                      onClick={() => {
                        alert(`Booking ${destination.name} for ${destination.price}`);
                      }}
                    >
                      Book Now
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )
      
      case 'services':
        return (
          <div className="space-y-6" data-aos="fade-up" id="services">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              We offer comprehensive travel solutions to make your journey seamless and memorable
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: '✈️',
                  title: 'Flight Tickets',
                  description: 'Book domestic and international flights with the best deals and flexible options. We work with major airlines to ensure you get the best prices and schedules.',
                  features: ['Best price guarantee', '24/7 customer support', 'Flexible booking', 'Instant confirmation']
                },
                {
                  icon: '🏨',
                  title: 'Hotel Reservations',
                  description: 'Find and book the perfect accommodation from budget hotels to luxury resorts. We have partnerships with thousands of properties worldwide.',
                  features: ['Wide selection', 'Instant booking', 'Free cancellation', 'Exclusive deals']
                },
                {
                  icon: '👥',
                  title: 'Group Trips',
                  description: 'Organize memorable group adventures with customized itineraries, group discounts, and dedicated coordinators for seamless experiences.',
                  features: ['Custom itineraries', 'Group discounts', 'Dedicated coordinator', 'Flexible planning']
                },
                {
                  icon: '🎒',
                  title: 'Tour Packages',
                  description: 'Complete travel packages including transportation, accommodation, meals, and guided tours for hassle-free vacations.',
                  features: ['All-inclusive packages', 'Expert guides', 'Local experiences', 'Value for money']
                },
                {
                  icon: '📄',
                  title: 'Visa Assistance',
                  description: 'Professional visa consultation and application assistance for all major destinations with high success rates and fast processing.',
                  features: ['Document preparation', 'Application submission', 'Interview coaching', 'Fast processing']
                },
                {
                  icon: '🚗',
                  title: 'Transportation',
                  description: 'Arrange airport transfers, car rentals, and local transportation to ensure smooth mobility throughout your trip.',
                  features: ['Airport transfers', 'Car rentals', 'Local transport', 'Chauffeur services']
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border-t-4 border-blue-600"
                >
                  <div className="text-5xl mb-6 text-center">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 text-center">{service.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                        <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                    Learn More
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        )
      
      case 'about':
        return (
          <div className="space-y-6" data-aos="fade-up">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">About Hatem Travel</h2>
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Our Story</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  Founded over 15 years ago, Hatem Travel has grown from a small local agency to a 
                  globally recognized travel partner. Our passion for exploration and commitment to 
                  excellence drives everything we do.
                </p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  We believe that travel is more than just visiting places—it's about creating 
                  memories, experiencing cultures, and connecting with people from around the world.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-t-4 border-blue-600">
                  <div className="text-4xl mb-4">🎯</div>
                  <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Our Mission</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    To provide exceptional travel experiences that inspire, educate, and create 
                    lasting memories for every traveler.
                  </p>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-t-4 border-purple-600">
                  <div className="text-4xl mb-4">👁️</div>
                  <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Our Vision</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    To be the world's most trusted travel agency, known for innovation, 
                    personalization, and outstanding customer service.
                  </p>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-t-4 border-green-600">
                  <div className="text-4xl mb-4">💎</div>
                  <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Our Values</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Integrity, excellence, innovation, and a genuine passion for helping 
                    people explore the world safely and comfortably.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )
      
      case 'offers':
        return (
          <div className="space-y-6" data-aos="fade-up" id="offers">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">Special Offers</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Discover our exclusive travel packages and limited-time deals
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Dubai Luxury Escape',
                  image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop',
                  description: '5 nights in a 5-star hotel with breakfast, city tour, and desert safari included.',
                  originalPrice: '$2,000',
                  price: '$1,400',
                  discount: '30% OFF'
                },
                {
                  title: 'Paris Romance Package',
                  image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop',
                  description: '4 nights with Eiffel Tower dinner, Seine river cruise, and museum passes.',
                  originalPrice: '$2,400',
                  price: '$1,800',
                  discount: '25% OFF'
                },
                {
                  title: 'Maldives Paradise',
                  image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
                  description: '7 nights in overwater villa with all-inclusive dining and water sports.',
                  originalPrice: '$5,000',
                  price: '$3,000',
                  discount: '40% OFF'
                },
                {
                  title: 'Tokyo Adventure',
                  image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&h=400&fit=crop',
                  description: '6 nights with cultural tours, sumo wrestling, and Mount Fuji day trip.',
                  originalPrice: '$2,500',
                  price: '$2,000',
                  discount: '20% OFF'
                },
                {
                  title: 'Santorini Getaway',
                  image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=600&h=400&fit=crop',
                  description: '5 nights with sunset cruise, wine tasting, and volcano tour included.',
                  originalPrice: '$2,200',
                  price: '$1,430',
                  discount: '35% OFF'
                },
                {
                  title: 'New York City Break',
                  image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=600&h=400&fit=crop',
                  description: '4 nights with Broadway show, Statue of Liberty, and city pass included.',
                  originalPrice: '$1,800',
                  price: '$1,530',
                  discount: '15% OFF'
                }
              ].map((offer, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
                >
                  <div className="relative">
                    <img 
                      src={offer.image}
                      alt={offer.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                      {offer.discount}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{offer.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {offer.description}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-gray-400 line-through text-sm">{offer.originalPrice}</span>
                        <span className="text-2xl font-bold text-blue-600 ml-2">{offer.price}</span>
                      </div>
                    </div>
                    <button 
                      className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                      onClick={() => {
                        alert(`Booking ${offer.title} for ${offer.price}`);
                      }}
                    >
                      Book Now
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )
      
      case 'contact':
        return (
          <div className="space-y-6" data-aos="fade-up" id="contact">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">Contact Us</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Get in touch with us for any inquiries or to plan your next adventure
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Form */}
              <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Send us a Message</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white" 
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white" 
                      placeholder="+213 697 65 20 05"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Destination</label>
                    <select 
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                    >
                      <option value="">Select Destination</option>
                      <option value="dubai">Dubai, UAE</option>
                      <option value="paris">Paris, France</option>
                      <option value="maldives">Maldives</option>
                      <option value="tokyo">Tokyo, Japan</option>
                      <option value="santorini">Santorini, Greece</option>
                      <option value="newyork">New York, USA</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Travel Date</label>
                    <input 
                      type="date" 
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Send Inquiry
                  </button>
                </form>
              </div>

              {/* Contact Information & Map */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white p-8 rounded-xl shadow-lg">
                  <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">📍</span>
                      </div>
                      <div className="ml-4">
                        <div className="font-semibold mb-1">Office Address</div>
                        <div className="text-white/90">123 Travel Street, Suite 456<br/>City Center, Country</div>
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

                <GoogleMap />
              </div>
            </div>
          </div>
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
      <section id="home" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-6">
          {/* Tabs Navigation */}
          <div className="flex justify-center mb-12 overflow-x-auto">
            <div className="inline-flex bg-white dark:bg-gray-700 rounded-full p-2 shadow-lg">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {renderContent()}
          </motion.div>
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
                <li><a href="#home" className="text-gray-400 hover:text-blue-400 transition-colors">Home</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-blue-400 transition-colors">About</a></li>
                <li><a href="#offers" className="text-gray-400 hover:text-blue-400 transition-colors">Offers</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-blue-400 transition-colors">Contact</a></li>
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
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">📷</a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">🐦</a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">in</a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Hatem Travel. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/213697652005?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20travel%20services"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50"
        aria-label="Contact us on WhatsApp"
      >
        <svg 
          className="w-6 h-6" 
          fill="currentColor" 
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/>
        </svg>
      </a>
    </div>
  )
}
