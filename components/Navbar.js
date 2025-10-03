'use client'

import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '../contexts/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const { t } = useLanguage()

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.destinations'), path: '/destinations' },
    { name: t('nav.virtualTours'), path: '/virtual-tours' },
    { name: t('nav.calculator'), path: '/calculator' },
    { name: t('nav.offers'), path: '/offers' },
    { name: t('nav.blog'), path: '/blog' },
    { name: t('nav.contact'), path: '/contact' }
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <span className="text-3xl">✈️</span>
              <span className={`text-2xl font-bold ${scrolled ? 'text-gray-800 dark:text-white' : 'text-white'}`}>
                Hatem Travel
              </span>
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <span
                  className={`font-semibold transition-colors duration-300 hover:text-blue-600 cursor-pointer ${
                    pathname === item.path 
                      ? 'text-blue-600' 
                      : scrolled ? 'text-gray-700 dark:text-gray-300' : 'text-white'
                  }`}
                >
                  {item.name}
                </span>
              </Link>
            ))}
            
            {/* Language Switcher */}
            <LanguageSwitcher scrolled={scrolled} />
            
            {/* Dark Mode Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className={`p-2 rounded-full transition-colors ${
                  scrolled ? 'bg-gray-200 dark:bg-gray-700' : 'bg-white/20'
                }`}
              >
                {theme === 'dark' ? '🌞' : '🌙'}
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 ${scrolled ? 'text-gray-800 dark:text-white' : 'text-white'}`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 pb-4 space-y-3"
          >
            {menuItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <div
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block w-full text-left py-2 transition-colors cursor-pointer ${
                    pathname === item.path
                      ? 'text-blue-600 font-semibold'
                      : 'text-gray-700 dark:text-gray-300 hover:text-blue-600'
                  }`}
                >
                  {item.name}
                </div>
              </Link>
            ))}
            {/* Language Switcher for Mobile */}
            <div className="py-2">
              <LanguageSwitcher scrolled={true} className="w-full" />
            </div>
            
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="block w-full text-left py-2 text-gray-700 dark:text-gray-300"
              >
                {theme === 'dark' ? '🌞 Light Mode' : '🌙 Dark Mode'}
              </button>
            )}
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}
