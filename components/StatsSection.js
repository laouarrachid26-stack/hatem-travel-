'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

export default function StatsSection() {
  const stats = [
    { id: 1, number: 15, suffix: '+', label: 'Years Experience', icon: '🏆' },
    { id: 2, number: 50000, suffix: '+', label: 'Happy Travelers', icon: '😊' },
    { id: 3, number: 100, suffix: '+', label: 'Destinations', icon: '🌍' },
    { id: 4, number: 98, suffix: '%', label: 'Satisfaction Rate', icon: '⭐' },
  ]

  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-800 dark:to-purple-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center text-white"
            >
              <div className="text-5xl mb-4">{stat.icon}</div>
              <Counter target={stat.number} suffix={stat.suffix} />
              <div className="text-lg font-semibold opacity-90">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    let start = 0
    const duration = 2000
    const increment = target / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [isVisible, target])

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold mb-2">
      {count.toLocaleString()}{suffix}
    </div>
  )
}
