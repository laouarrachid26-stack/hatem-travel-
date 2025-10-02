'use client'

import { useEffect, useState } from 'react'

export default function OffersPage() {
  const [offers, setOffers] = useState([])

  useEffect(() => {
    loadOffers()
  }, [])

  const loadOffers = () => {
    const storedOffers = JSON.parse(localStorage.getItem('travelOffers') || '[]')
    // Add some default offers if none exist
    if (storedOffers.length === 0) {
      const defaultOffers = [
        {
          id: 1,
          title: 'Dubai Luxury Escape',
          destination: 'Dubai, UAE',
          price: 1400,
          originalPrice: 2000,
          image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=300&fit=crop',
          description: '5 nights in 5-star hotel with breakfast and desert safari'
        },
        {
          id: 2,
          title: 'Paris Romance Package',
          destination: 'Paris, France',
          price: 1800,
          originalPrice: 2400,
          image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop',
          description: '4 nights with Eiffel Tower dinner and Seine cruise'
        },
        {
          id: 3,
          title: 'Maldives Paradise',
          destination: 'Maldives',
          price: 3000,
          originalPrice: 5000,
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
          description: '7 nights in overwater villa with all-inclusive'
        }
      ]
      localStorage.setItem('travelOffers', JSON.stringify(defaultOffers))
      setOffers(defaultOffers)
    } else {
      setOffers(storedOffers)
    }
  }

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this offer?')) {
      const updatedOffers = offers.filter(offer => offer.id !== id)
      localStorage.setItem('travelOffers', JSON.stringify(updatedOffers))
      setOffers(updatedOffers)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Travel Offers</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage all travel packages</p>
        </div>
        <a
          href="/dashboard/add-offer"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <span>➕</span>
          <span>Add New Offer</span>
        </a>
      </div>

      {offers.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12 text-center">
          <div className="text-6xl mb-4">✈️</div>
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">No Offers Yet</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Start by adding your first travel package</p>
          <a
            href="/dashboard/add-offer"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add First Offer
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <div key={offer.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <img
                src={offer.image}
                alt={offer.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{offer.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-2">📍 {offer.destination}</p>
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">{offer.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    {offer.originalPrice && (
                      <span className="text-gray-400 line-through text-sm mr-2">${offer.originalPrice}</span>
                    )}
                    <span className="text-2xl font-bold text-blue-600">${offer.price}</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(offer.id)}
                    className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
