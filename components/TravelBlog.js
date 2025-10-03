'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function TravelBlog() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Posts', icon: '📰' },
    { id: 'tips', name: 'Travel Tips', icon: '💡' },
    { id: 'guides', name: 'Destination Guides', icon: '🗺️' },
    { id: 'culture', name: 'Culture & Food', icon: '🍜' },
    { id: 'adventure', name: 'Adventure', icon: '🏔️' }
  ]

  const blogPosts = [
    {
      id: 1,
      title: '10 Essential Travel Tips for First-Time Visitors to Dubai',
      excerpt: 'Discover insider secrets to make your Dubai trip unforgettable, from cultural etiquette to hidden gems.',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop',
      category: 'tips',
      author: 'Sarah Ahmed',
      date: '2024-01-15',
      readTime: '5 min read',
      tags: ['Dubai', 'Tips', 'Middle East']
    },
    {
      id: 2,
      title: 'The Ultimate Paris Food Guide: Where Locals Actually Eat',
      excerpt: 'Skip the tourist traps and discover authentic Parisian cuisine at these local favorites.',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop',
      category: 'culture',
      author: 'Jean-Pierre Martin',
      date: '2024-01-12',
      readTime: '8 min read',
      tags: ['Paris', 'Food', 'Culture']
    },
    {
      id: 3,
      title: 'Hiking the Atlas Mountains: A Complete Adventure Guide',
      excerpt: 'Everything you need to know for an epic trekking adventure in Morocco\'s stunning Atlas Mountains.',
      image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=600&h=400&fit=crop',
      category: 'adventure',
      author: 'Omar Benali',
      date: '2024-01-10',
      readTime: '12 min read',
      tags: ['Morocco', 'Hiking', 'Adventure']
    },
    {
      id: 4,
      title: 'Istanbul in 48 Hours: The Perfect Weekend Itinerary',
      excerpt: 'Make the most of a short trip to Istanbul with this carefully crafted two-day itinerary.',
      image: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=600&h=400&fit=crop',
      category: 'guides',
      author: 'Ayşe Demir',
      date: '2024-01-08',
      readTime: '6 min read',
      tags: ['Istanbul', 'Itinerary', 'Weekend']
    },
    {
      id: 5,
      title: 'Budget Travel Secrets: How to See Europe for Under $50/Day',
      excerpt: 'Proven strategies to explore Europe without breaking the bank, from accommodation to transportation.',
      image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&h=400&fit=crop',
      category: 'tips',
      author: 'Marco Rossi',
      date: '2024-01-05',
      readTime: '10 min read',
      tags: ['Budget', 'Europe', 'Backpacking']
    },
    {
      id: 6,
      title: 'Japanese Etiquette: Do\'s and Don\'ts for Respectful Travel',
      excerpt: 'Navigate Japanese culture with confidence using these essential etiquette tips for travelers.',
      image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&h=400&fit=crop',
      category: 'culture',
      author: 'Yuki Tanaka',
      date: '2024-01-03',
      readTime: '7 min read',
      tags: ['Japan', 'Culture', 'Etiquette']
    }
  ]

  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory)

  const featuredPost = blogPosts[0]

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            📝 <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">Travel Blog & Tips</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover insider tips, destination guides, and inspiring stories from fellow travelers
          </p>
        </motion.div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8">
                <div className="flex items-center mb-4">
                  <span className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                  <span className="ml-3 text-sm text-gray-500 dark:text-gray-400">
                    {featuredPost.readTime}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4">
                  {featuredPost.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                      {featuredPost.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-white">{featuredPost.author}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{featuredPost.date}</p>
                    </div>
                  </div>
                  <button className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                    Read More →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:shadow-md'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.slice(1).map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden group cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-black bg-opacity-70 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {categories.find(cat => cat.id === post.category)?.icon} {categories.find(cat => cat.id === post.category)?.name}
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 text-gray-800 px-2 py-1 rounded text-sm font-semibold">
                  {post.readTime}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Author & Date */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold mr-2">
                      {post.author.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-white">{post.author}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{post.date}</p>
                    </div>
                  </div>
                  <button className="text-green-600 hover:text-green-700 font-semibold text-sm">
                    Read More →
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-3xl p-12 text-center text-white"
        >
          <h3 className="text-4xl font-bold mb-4">Share Your Travel Story</h3>
          <p className="text-xl mb-8 opacity-90">Have an amazing travel experience? We'd love to feature your story!</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all shadow-lg">
              Submit Your Story
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-green-600 transition-all">
              Subscribe to Blog
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
