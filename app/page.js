'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import BookingForm from '../components/BookingForm'
import TestimonialsSlider from '../components/TestimonialsSlider'
import StatsSection from '../components/StatsSection'
import Newsletter from '../components/Newsletter'
import Partners from '../components/Partners'
import OffersSection from '../components/OffersSection'
import FlashSaleCountdown from '../components/FlashSaleCountdown'
import LiveBookingNotifications from '../components/LiveBookingNotifications'
import VideoTestimonials from '../components/VideoTestimonials'
import TravelBlog from '../components/TravelBlog'
import Virtual360Tours from '../components/Virtual360Tours'
import { useLanguage } from '../contexts/LanguageContext'

export default function Home() {
  const { t } = useLanguage()
  
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Hero />
      
      <StatsSection />
      
      {/* Flash Sale Section */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <FlashSaleCountdown 
            discount="40% OFF" 
            className="max-w-md mx-auto"
          />
        </div>
      </section>
      
      {/* Welcome Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            {/* Welcome Header */}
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
                {t('common.welcome')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Hatem Travel</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                {t('hero.subtitle')}
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {[
                {
                  icon: '🌟',
                  title: t('features.bestPrices'),
                  description: t('features.bestPricesDesc')
                },
                {
                  icon: '🛡️',
                  title: t('features.secureBooking'),
                  description: t('features.secureBookingDesc')
                },
                {
                  icon: '🎯',
                  title: t('features.support'),
                  description: t('features.supportDesc')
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

            {/* Quick Links Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
              {[
                {
                  title: t('quickLinks.destinations'),
                  icon: '🌍',
                  description: t('quickLinks.destinationsDesc'),
                  link: '/destinations',
                  color: 'from-blue-500 to-cyan-500'
                },
                {
                  title: t('quickLinks.virtualTours'),
                  icon: '🥽',
                  description: t('quickLinks.virtualToursDesc'),
                  link: '/virtual-tours',
                  color: 'from-purple-500 to-pink-500'
                },
                {
                  title: t('quickLinks.calculator'),
                  icon: '💰',
                  description: t('quickLinks.calculatorDesc'),
                  link: '/calculator',
                  color: 'from-green-500 to-teal-500'
                },
                {
                  title: t('quickLinks.offers'),
                  icon: '🎁',
                  description: t('quickLinks.offersDesc'),
                  link: '/offers',
                  color: 'from-orange-500 to-red-500'
                },
                {
                  title: t('quickLinks.suggestions'),
                  icon: '🧭',
                  description: t('quickLinks.suggestionsDesc'),
                  link: '/suggestions',
                  color: 'from-indigo-500 to-blue-500'
                },
                {
                  title: t('quickLinks.loyalty'),
                  icon: '🏆',
                  description: t('quickLinks.loyaltyDesc'),
                  link: '/loyalty',
                  color: 'from-yellow-500 to-orange-500'
                },
                {
                  title: t('quickLinks.blog'),
                  icon: '📝',
                  description: t('quickLinks.blogDesc'),
                  link: '/blog',
                  color: 'from-cyan-500 to-blue-500'
                },
                {
                  title: t('quickLinks.contact'),
                  icon: '📞',
                  description: t('quickLinks.contactDesc'),
                  link: '/contact',
                  color: 'from-red-500 to-pink-500'
                }
              ].map((item, index) => (
                <Link key={index} href={item.link}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden group cursor-pointer"
                  >
                    <div className={`bg-gradient-to-r ${item.color} p-8 text-center`}>
                      <div className="text-6xl mb-2">{item.icon}</div>
                    </div>
                    <div className="p-6 text-center">
                      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{item.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
                      <div className="mt-4 text-blue-600 font-semibold group-hover:translate-x-2 transition-transform inline-block">
                        {t('quickLinks.explore')}
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white mt-16">
              <h3 className="text-4xl font-bold mb-4">{t('common.readyToStart')}</h3>
              <p className="text-xl mb-8 opacity-90">{t('common.exploreDestinations')}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/destinations">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all shadow-lg"
                  >
{t('common.browseDestinations')}
                  </motion.button>
                </Link>
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all"
                  >
{t('common.contactUs')}
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <OffersSection />
      <Virtual360Tours />
      <BookingForm />
      <VideoTestimonials />
      <TestimonialsSlider />
      <TravelBlog />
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
              <h4 className="text-lg font-bold mb-4">{t('footer.quickLinks')}</h4>
              <ul className="space-y-2">
                <li><Link href="/" className="text-gray-400 hover:text-blue-400 transition-colors">Home</Link></li>
                <li><Link href="/destinations" className="text-gray-400 hover:text-blue-400 transition-colors">Destinations</Link></li>
                <li><Link href="/services" className="text-gray-400 hover:text-blue-400 transition-colors">Services</Link></li>
                <li><Link href="/about" className="text-gray-400 hover:text-blue-400 transition-colors">About</Link></li>
                <li><Link href="/offers" className="text-gray-400 hover:text-blue-400 transition-colors">Offers</Link></li>
                <li><Link href="/contact" className="text-gray-400 hover:text-blue-400 transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">{t('footer.services')}</h4>
              <ul className="space-y-2">
                <li><span className="text-gray-400">{t('services.flightBooking')}</span></li>
                <li><span className="text-gray-400">{t('services.hotelReservations')}</span></li>
                <li><span className="text-gray-400">{t('services.tourPackages')}</span></li>
                <li><span className="text-gray-400">{t('services.visaAssistance')}</span></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">{t('footer.followUs')}</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">f</a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">📷</a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors">🐦</a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">in</a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>{t('footer.copyright')}</p>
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

      {/* Live Booking Notifications */}
      <LiveBookingNotifications />
    </div>
  )
}
