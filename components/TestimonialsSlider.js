'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import { motion } from 'framer-motion'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export default function TestimonialsSlider() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Honeymooner',
      image: 'https://i.pravatar.cc/150?img=1',
      rating: 5,
      text: 'Hatem Travel made our honeymoon in Maldives absolutely perfect! Every detail was taken care of, and the experience exceeded all our expectations. The personalized service was outstanding!',
      destination: 'Maldives'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Family Traveler',
      image: 'https://i.pravatar.cc/150?img=12',
      rating: 5,
      text: 'Professional service from start to finish. The team helped us plan an amazing family vacation to Dubai. The kids had a blast, and we created memories that will last forever!',
      destination: 'Dubai'
    },
    {
      id: 3,
      name: 'Amira Hassan',
      role: 'Business Traveler',
      image: 'https://i.pravatar.cc/150?img=5',
      rating: 5,
      text: "I've used Hatem Travel for multiple business trips and vacations. Their attention to detail and customer service is unmatched. They truly care about making your journey special.",
      destination: 'Multiple Destinations'
    },
    {
      id: 4,
      name: 'David Martinez',
      role: 'Adventure Seeker',
      image: 'https://i.pravatar.cc/150?img=13',
      rating: 5,
      text: 'The Tokyo adventure package was incredible! From cultural tours to Mount Fuji, everything was perfectly organized. Hatem Travel knows how to create authentic experiences.',
      destination: 'Tokyo'
    },
    {
      id: 5,
      name: 'Emma Williams',
      role: 'Solo Traveler',
      image: 'https://i.pravatar.cc/150?img=9',
      rating: 5,
      text: 'As a solo female traveler, I felt completely safe and supported throughout my Paris trip. The itinerary was perfect, and the 24/7 support gave me peace of mind.',
      destination: 'Paris'
    }
  ]

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            What Our Clients Say
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Real experiences from real travelers who trusted us with their journeys
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="pb-12"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 h-full">
                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xl">⭐</span>
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-gray-700 dark:text-gray-300 mb-6 italic leading-relaxed">
                    "{testimonial.text}"
                  </p>

                  {/* Destination Badge */}
                  <div className="mb-4">
                    <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-semibold">
                      📍 {testimonial.destination}
                    </span>
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-blue-600"
                    />
                    <div className="ml-4">
                      <div className="font-bold text-gray-800 dark:text-white">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}
