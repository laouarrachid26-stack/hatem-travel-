'use client'

import { useEffect, useState } from 'react'

export default function BookingsPage() {
  const [bookings, setBookings] = useState([])
  const [filter, setFilter] = useState('all') // all, pending, accepted, rejected, cancelled
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    loadBookings()
  }, [])

  const loadBookings = () => {
    const storedBookings = JSON.parse(localStorage.getItem('bookings') || '[]')
    setBookings(storedBookings)
  }

  const updateBookingStatus = (id, newStatus, notes = '') => {
    const updatedBookings = bookings.map(booking =>
      booking.id === id ? { 
        ...booking, 
        status: newStatus,
        statusUpdatedAt: new Date().toISOString(),
        adminNotes: notes
      } : booking
    )
    localStorage.setItem('bookings', JSON.stringify(updatedBookings))
    setBookings(updatedBookings)
    setShowModal(false)
    setSelectedBooking(null)
  }

  const acceptBooking = (booking) => {
    setSelectedBooking(booking)
    setShowModal(true)
  }

  const rejectBooking = (booking) => {
    const reason = prompt('Please provide a reason for rejection:')
    if (reason) {
      updateBookingStatus(booking.id, 'rejected', reason)
    }
  }

  const deleteBooking = (id) => {
    if (confirm('Are you sure you want to delete this booking?')) {
      const updatedBookings = bookings.filter(booking => booking.id !== id)
      localStorage.setItem('bookings', JSON.stringify(updatedBookings))
      setBookings(updatedBookings)
    }
  }

  const filteredBookings = filter === 'all'
    ? bookings
    : bookings.filter(b => b.status === filter)

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'accepted': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'confirmed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'cancelled': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return '⏳'
      case 'accepted': return '✅'
      case 'rejected': return '❌'
      case 'confirmed': return '🎫'
      case 'cancelled': return '🚫'
      default: return '📝'
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Bookings</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage customer reservations</p>
        </div>
        <div className="text-gray-600 dark:text-gray-400">
          Total: <span className="font-bold text-gray-800 dark:text-white">{bookings.length}</span> bookings
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-2 mb-6 inline-flex space-x-2">
        {['all', 'pending', 'accepted', 'rejected', 'confirmed', 'cancelled'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-6 py-2 rounded-lg font-semibold capitalize transition-colors ${
              filter === status
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {status}
            {status !== 'all' && (
              <span className="ml-2 text-sm">
                ({bookings.filter(b => b.status === status).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {filteredBookings.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12 text-center">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">No Bookings Yet</h3>
          <p className="text-gray-600 dark:text-gray-400">Bookings from your website will appear here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((booking) => (
            <div key={booking.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex-1 mb-4 md:mb-0">
                  <div className="flex items-center space-x-3 mb-3">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">{booking.fullName}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(booking.status)}`}>
                      {getStatusIcon(booking.status)} {booking.status}
                    </span>
                    {booking.confirmationNumber && (
                      <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                        #{booking.confirmationNumber}
                      </span>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-600 dark:text-gray-400">
                    <div className="flex items-center space-x-2">
                      <span>📧</span>
                      <span>{booking.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>📞</span>
                      <span>{booking.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>📍</span>
                      <span>{booking.destination}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>👥</span>
                      <span>{booking.numberOfPeople} travelers</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>📅</span>
                      <span>{booking.travelDate}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>🕐</span>
                      <span>{new Date(booking.submittedAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {booking.message && (
                    <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        <strong>Message:</strong> {booking.message}
                      </p>
                    </div>
                  )}

                  {booking.adminNotes && (
                    <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <p className="text-sm text-blue-800 dark:text-blue-200">
                        <strong>Admin Notes:</strong> {booking.adminNotes}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-2">
                  {booking.status === 'pending' && (
                    <>
                      <button
                        onClick={() => acceptBooking(booking)}
                        className="flex-1 md:flex-none bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-semibold"
                      >
                        ✅ Accept
                      </button>
                      <button
                        onClick={() => rejectBooking(booking)}
                        className="flex-1 md:flex-none bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm font-semibold"
                      >
                        ❌ Reject
                      </button>
                    </>
                  )}
                  {booking.status === 'accepted' && (
                    <button
                      onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                      className="flex-1 md:flex-none bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-semibold"
                    >
                      🎫 Confirm Trip
                    </button>
                  )}
                  {(booking.status === 'accepted' || booking.status === 'confirmed') && (
                    <button
                      onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                      className="flex-1 md:flex-none bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors text-sm"
                    >
                      🚫 Cancel
                    </button>
                  )}
                  <button
                    onClick={() => deleteBooking(booking.id)}
                    className="flex-1 md:flex-none bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition-colors text-sm"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Accept Booking Modal */}
      {showModal && selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              Accept Booking Request
            </h3>
            <div className="mb-6">
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                <strong>Customer:</strong> {selectedBooking.fullName}
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                <strong>Destination:</strong> {selectedBooking.destination}
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                <strong>Travel Date:</strong> {selectedBooking.travelDate}
              </p>
              
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Acceptance Notes (Optional)
              </label>
              <textarea
                id="acceptanceNotes"
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 dark:bg-gray-700 dark:text-white"
                placeholder="Add any special instructions or notes for the customer..."
              ></textarea>
            </div>
            
            <div className="flex space-x-4">
              <button
                onClick={() => {
                  const notes = document.getElementById('acceptanceNotes').value
                  updateBookingStatus(selectedBooking.id, 'accepted', notes)
                }}
                className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                ✅ Accept Booking
              </button>
              <button
                onClick={() => {
                  setShowModal(false)
                  setSelectedBooking(null)
                }}
                className="flex-1 bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
