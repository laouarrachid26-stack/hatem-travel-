'use client'

import { useState } from 'react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('home')

  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'offers', label: 'Offers' },
    { id: 'contact', label: 'Contact Us' }
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Welcome to Hatem Travel</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=500&fit=crop" 
                  alt="Travel" 
                  className="rounded-lg shadow-lg w-full h-64 object-cover"
                />
              </div>
              <div className="space-y-4">
                <p className="text-lg text-gray-600 leading-relaxed">
                  Discover the world with Hatem Travel, your trusted partner for unforgettable journeys. 
                  We specialize in creating personalized travel experiences that exceed expectations.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  From exotic destinations to cultural immersions, we handle every detail with care and professionalism.
                </p>
                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600">15+</div>
                    <div className="text-sm text-gray-600">Years</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-3xl font-bold text-purple-600">50K+</div>
                    <div className="text-sm text-gray-600">Travelers</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-3xl font-bold text-green-600">100+</div>
                    <div className="text-sm text-gray-600">Destinations</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      
      case 'about':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">About Hatem Travel</h2>
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Story</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Founded over 15 years ago, Hatem Travel has grown from a small local agency to a 
                  globally recognized travel partner. Our passion for exploration and commitment to 
                  excellence drives everything we do.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  We believe that travel is more than just visiting places—it's about creating 
                  memories, experiencing cultures, and connecting with people from around the world.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-blue-600">
                  <div className="text-4xl mb-4">🎯</div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Our Mission</h4>
                  <p className="text-gray-600">
                    To provide exceptional travel experiences that inspire, educate, and create 
                    lasting memories for every traveler.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-purple-600">
                  <div className="text-4xl mb-4">👁️</div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Our Vision</h4>
                  <p className="text-gray-600">
                    To be the world's most trusted travel agency, known for innovation, 
                    personalization, and outstanding customer service.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-green-600">
                  <div className="text-4xl mb-4">💎</div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Our Values</h4>
                  <p className="text-gray-600">
                    Integrity, excellence, innovation, and a genuine passion for helping 
                    people explore the world safely and comfortably.
                  </p>
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Why Choose Us?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 text-xl">✓</span>
                    <span className="text-gray-600">Expert travel consultants with years of experience</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 text-xl">✓</span>
                    <span className="text-gray-600">Personalized itineraries tailored to your preferences</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 text-xl">✓</span>
                    <span className="text-gray-600">24/7 customer support throughout your journey</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 text-xl">✓</span>
                    <span className="text-gray-600">Competitive pricing with no hidden fees</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 text-xl">✓</span>
                    <span className="text-gray-600">Partnerships with top airlines, hotels, and tour operators</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )
      
      case 'offers':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Special Offers</h2>
            <p className="text-lg text-gray-600 mb-8">
              Discover our exclusive travel packages and limited-time deals
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Offer 1 */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop" 
                    alt="Dubai" 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    30% OFF
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Dubai Luxury Escape</h3>
                  <p className="text-gray-600 mb-4">
                    5 nights in a 5-star hotel with breakfast, city tour, and desert safari included.
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-gray-400 line-through text-sm">$2,000</span>
                      <span className="text-2xl font-bold text-blue-600 ml-2">$1,400</span>
                    </div>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>

              {/* Offer 2 */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop" 
                    alt="Paris" 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    25% OFF
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Paris Romance Package</h3>
                  <p className="text-gray-600 mb-4">
                    4 nights with Eiffel Tower dinner, Seine river cruise, and museum passes.
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-gray-400 line-through text-sm">$2,400</span>
                      <span className="text-2xl font-bold text-blue-600 ml-2">$1,800</span>
                    </div>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>

              {/* Offer 3 */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop" 
                    alt="Maldives" 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    40% OFF
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Maldives Paradise</h3>
                  <p className="text-gray-600 mb-4">
                    7 nights in overwater villa with all-inclusive dining and water sports.
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-gray-400 line-through text-sm">$5,000</span>
                      <span className="text-2xl font-bold text-blue-600 ml-2">$3,000</span>
                    </div>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>

              {/* Offer 4 */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&h=400&fit=crop" 
                    alt="Tokyo" 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    20% OFF
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Tokyo Adventure</h3>
                  <p className="text-gray-600 mb-4">
                    6 nights with cultural tours, sumo wrestling, and Mount Fuji day trip.
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-gray-400 line-through text-sm">$2,500</span>
                      <span className="text-2xl font-bold text-blue-600 ml-2">$2,000</span>
                    </div>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>

              {/* Offer 5 */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=600&h=400&fit=crop" 
                    alt="Santorini" 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    35% OFF
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Santorini Getaway</h3>
                  <p className="text-gray-600 mb-4">
                    5 nights with sunset cruise, wine tasting, and volcano tour included.
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-gray-400 line-through text-sm">$2,200</span>
                      <span className="text-2xl font-bold text-blue-600 ml-2">$1,430</span>
                    </div>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>

              {/* Offer 6 */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=600&h=400&fit=crop" 
                    alt="New York" 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    15% OFF
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">New York City Break</h3>
                  <p className="text-gray-600 mb-4">
                    4 nights with Broadway show, Statue of Liberty, and city pass included.
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-gray-400 line-through text-sm">$1,800</span>
                      <span className="text-2xl font-bold text-blue-600 ml-2">$1,530</span>
                    </div>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-xl mt-8">
              <h3 className="text-2xl font-bold mb-4">Limited Time Offer!</h3>
              <p className="text-lg mb-4">
                Book any package before the end of the month and get an additional 10% off plus free travel insurance!
              </p>
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                Claim Your Discount
              </button>
            </div>
          </div>
        )
      
      case 'contact':
        return (
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Contact Us</h2>
            <p className="text-lg text-gray-600 mb-8">
              Get in touch with us for any inquiries or to plan your next adventure
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Form */}
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" 
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" 
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" 
                      placeholder="+1 234 567 8900"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Message</label>
                    <textarea 
                      rows="5" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" 
                      placeholder="Tell us about your travel plans..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </div>

              {/* Contact Information */}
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
                        <div className="text-white/90">+1 (234) 567-8900</div>
                        <div className="text-white/90">+1 (234) 567-8901</div>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">✉️</span>
                      </div>
                      <div className="ml-4">
                        <div className="font-semibold mb-1">Email</div>
                        <div className="text-white/90">info@hatemtravel.com</div>
                        <div className="text-white/90">bookings@hatemtravel.com</div>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">🕐</span>
                      </div>
                      <div className="ml-4">
                        <div className="font-semibold mb-1">Business Hours</div>
                        <div className="text-white/90">Monday - Friday: 9:00 AM - 6:00 PM</div>
                        <div className="text-white/90">Saturday: 10:00 AM - 4:00 PM</div>
                        <div className="text-white/90">Sunday: Closed</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-white/20">
                    <div className="font-semibold mb-4">Follow Us</div>
                    <div className="flex space-x-4">
                      <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                        <span>f</span>
                      </button>
                      <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                        <span>📷</span>
                      </button>
                      <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                        <span>🐦</span>
                      </button>
                      <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                        <span>in</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-6 rounded-xl">
                  <h4 className="text-xl font-bold text-gray-800 mb-3">Need Immediate Assistance?</h4>
                  <p className="text-gray-600 mb-4">
                    Our 24/7 customer support team is always ready to help you with any urgent travel needs.
                  </p>
                  <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors w-full">
                    Call Now: +1 (234) 567-8900
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-3xl">✈️</span>
              <span className="text-2xl font-bold text-gray-800">Hatem Travel</span>
            </div>
            <div className="text-gray-600">
              <span className="font-semibold">📞 +1 (234) 567-8900</span>
            </div>
          </div>
        </div>
      </header>

      {/* Tabs Navigation */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-6">
          <div className="flex space-x-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-semibold transition-all duration-300 border-b-4 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600 bg-blue-50'
                    : 'border-transparent text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="animate-fadeIn">
          {renderContent()}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; 2025 Hatem Travel. All rights reserved.</p>
          <p className="text-gray-400 mt-2">Your trusted partner for unforgettable journeys</p>
        </div>
      </footer>
    </div>
  )
}
