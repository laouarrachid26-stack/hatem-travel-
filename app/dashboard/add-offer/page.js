'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AddOfferPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: '',
    destination: '',
    price: '',
    originalPrice: '',
    image: '',
    description: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Get existing offers
    const existingOffers = JSON.parse(localStorage.getItem('travelOffers') || '[]')
    
    // Create new offer
    const newOffer = {
      id: Date.now(),
      ...formData,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : null
    }
    
    // Save to localStorage
    localStorage.setItem('travelOffers', JSON.stringify([...existingOffers, newOffer]))
    
    // Redirect to offers page
    alert('Offer added successfully!')
    router.push('/dashboard/offers')
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Add New Offer</h1>
        <p className="text-gray-600 dark:text-gray-400">Create a new travel package</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Package Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                placeholder="Dubai Luxury Escape"
              />
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Destination *
              </label>
              <input
                type="text"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                placeholder="Dubai, UAE"
              />
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Price (USD) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                placeholder="1400"
              />
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Original Price (Optional)
              </label>
              <input
                type="number"
                name="originalPrice"
                value={formData.originalPrice}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
                placeholder="2000"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Image URL *
            </label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
              placeholder="https://images.unsplash.com/photo-..."
            />
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Use Unsplash or any image URL
            </p>
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:bg-gray-700 dark:text-white"
              placeholder="5 nights in 5-star hotel with breakfast and desert safari"
            ></textarea>
          </div>

          {/* Preview */}
          {formData.image && (
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Preview
              </label>
              <div className="border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                <img
                  src={formData.image}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                  onError={(e) => e.target.src = 'https://via.placeholder.com/400x300?text=Invalid+Image+URL'}
                />
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{formData.title || 'Package Title'}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-2">📍 {formData.destination || 'Destination'}</p>
                <div className="flex items-center space-x-2">
                  {formData.originalPrice && (
                    <span className="text-gray-400 line-through">${formData.originalPrice}</span>
                  )}
                  <span className="text-2xl font-bold text-blue-600">${formData.price || '0'}</span>
                </div>
              </div>
            </div>
          )}

          <div className="flex space-x-4">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
            >
              ✅ Add Offer
            </button>
            <button
              type="button"
              onClick={() => router.push('/dashboard/offers')}
              className="px-8 py-4 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
