'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Navbar from '../../components/Navbar'

export default function ServicesPage() {
  const services = [
    {
      icon: '✈️',
      title: 'Flight Tickets',
      description: 'Book domestic and international flights with the best deals and flexible options. We work with major airlines to ensure you get the best prices and schedules.',
      features: ['Best price guarantee', '24/7 customer support', 'Flexible booking', 'Instant confirmation'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '🏨',
      title: 'Hotel Reservations',
      description: 'Find and book the perfect accommodation from budget hotels to luxury resorts. We have partnerships with thousands of properties worldwide.',
      features: ['Wide selection', 'Instant booking', 'Free cancellation', 'Exclusive deals'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '👥',
      title: 'Group Trips',
      description: 'Organize memorable group adventures with customized itineraries, group discounts, and dedicated coordinators for seamless experiences.',
      features: ['Custom itineraries', 'Group discounts', 'Dedicated coordinator', 'Flexible planning'],
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: '🎒',
      title: 'Tour Packages',
      description: 'Complete travel packages including transportation, accommodation, meals, and guided tours for hassle-free vacations.',
      features: ['All-inclusive packages', 'Expert guides', 'Local experiences', 'Value for money'],
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: '📄',
      title: 'Visa Assistance',
      description: 'Professional visa consultation and application assistance for all major destinations with high success rates and fast processing.',
      features: ['Document preparation', 'Application submission', 'Interview coaching', 'Fast processing'],
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: '🚗',
      title: 'Transportation',
      description: 'Arrange airport transfers, car rentals, and local transportation to ensure smooth mobility throughout your trip.',
      features: ['Airport transfers', 'Car rentals', 'Local transport', 'Chauffeur services'],
      color: 'from-yellow-500 to-orange-500'
    }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=1080&fit=crop"
            alt="Services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-blue-900/80"></div>
        </div>
        <div className="container mx-auto px-6 z-10 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-4"
          >
            ✨ Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl"
          >
            Comprehensive travel solutions to make your journey seamless
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-6">
          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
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

                  <Link href="/contact">
                    <button className="w-full mt-4 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-all">
                      Learn More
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
            className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white"
          >
            <h3 className="text-4xl font-bold mb-4">Need Help Choosing?</h3>
            <p className="text-xl mb-8 opacity-90">Our travel experts are here to assist you</p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all shadow-lg"
              >
                Contact Us Now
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
