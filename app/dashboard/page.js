'use client'

import { useEffect, useState } from 'react'

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalOffers: 0,
    totalBookings: 0,
    pendingBookings: 0,
    revenue: 0
  })

  useEffect(() => {
    // Load stats from localStorage or API
    const offers = JSON.parse(localStorage.getItem('travelOffers') || '[]')
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]')
    
    setStats({
      totalOffers: offers.length,
      totalBookings: bookings.length,
      pendingBookings: bookings.filter(b => b.status === 'pending').length,
      acceptedBookings: bookings.filter(b => b.status === 'accepted').length,
      confirmedBookings: bookings.filter(b => b.status === 'confirmed').length,
      rejectedBookings: bookings.filter(b => b.status === 'rejected').length,
      revenue: bookings.filter(b => b.status === 'confirmed').length * 1500 // Mock calculation
    })
  }, [])

  const statCards = [
    { icon: '📝', label: 'Total Bookings', value: stats.totalBookings, color: 'blue' },
    { icon: '⏳', label: 'Pending Review', value: stats.pendingBookings, color: 'yellow' },
    { icon: '✅', label: 'Accepted', value: stats.acceptedBookings, color: 'green' },
    { icon: '🎫', label: 'Confirmed', value: stats.confirmedBookings, color: 'purple' },
    { icon: '❌', label: 'Rejected', value: stats.rejectedBookings, color: 'red' },
    { icon: '💰', label: 'Revenue', value: `$${stats.revenue.toLocaleString()}`, color: 'emerald' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Dashboard Overview</h1>
        <p className="text-gray-600 dark:text-gray-400">Welcome to Hatem Travel Admin Panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-4xl">{stat.icon}</span>
              <div className={`w-12 h-12 bg-${stat.color}-100 dark:bg-${stat.color}-900 rounded-full flex items-center justify-center`}>
                <span className={`text-${stat.color}-600 dark:text-${stat.color}-400 text-xl`}>📈</span>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-800 dark:text-white mb-2">{stat.value}</div>
            <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/dashboard/add-offer"
            className="flex items-center space-x-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
          >
            <span className="text-3xl">➕</span>
            <div>
              <div className="font-semibold text-gray-800 dark:text-white">Add New Offer</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Create travel package</div>
            </div>
          </a>

          <a
            href="/dashboard/bookings"
            className="flex items-center space-x-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
          >
            <span className="text-3xl">📝</span>
            <div>
              <div className="font-semibold text-gray-800 dark:text-white">View Bookings</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Manage reservations</div>
            </div>
          </a>

          <a
            href="/dashboard/offers"
            className="flex items-center space-x-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
          >
            <span className="text-3xl">✈️</span>
            <div>
              <div className="font-semibold text-gray-800 dark:text-white">Manage Offers</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Edit packages</div>
            </div>
          </a>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="text-2xl">📝</span>
            <div className="flex-1">
              <div className="font-semibold text-gray-800 dark:text-white">New booking received</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Dubai package - 2 travelers</div>
            </div>
            <div className="text-sm text-gray-500">2 hours ago</div>
          </div>

          <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="text-2xl">✈️</span>
            <div className="flex-1">
              <div className="font-semibold text-gray-800 dark:text-white">Offer updated</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Paris package price changed</div>
            </div>
            <div className="text-sm text-gray-500">5 hours ago</div>
          </div>

          <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <span className="text-2xl">👤</span>
            <div className="flex-1">
              <div className="font-semibold text-gray-800 dark:text-white">New user registration</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">john@example.com</div>
            </div>
            <div className="text-sm text-gray-500">1 day ago</div>
          </div>
        </div>
      </div>
    </div>
  )
}
