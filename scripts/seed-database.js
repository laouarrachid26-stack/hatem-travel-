// Run this script to populate your database with initial data
// Usage: node scripts/seed-database.js

const mongoose = require('mongoose')

// You'll need to set your MongoDB URI here or in .env.local
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hatem-travel'

const destinationsData = [
  {
    name: 'Dubai, UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop',
    price: '$1,200',
    duration: '5 Days / 4 Nights',
    description: 'Experience luxury shopping, modern architecture, and desert adventures.',
    category: 'international',
    rating: 4.8,
    reviews: 245,
    featured: true,
    active: true
  },
  {
    name: 'Paris, France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop',
    price: '$1,500',
    duration: '4 Days / 3 Nights',
    description: 'City of love with iconic landmarks, museums, and romantic dining.',
    category: 'international',
    rating: 4.9,
    reviews: 312,
    featured: true,
    active: true
  },
  {
    name: 'Maldives',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    price: '$2,800',
    duration: '7 Days / 6 Nights',
    description: 'Overwater bungalows, crystal clear waters, and ultimate relaxation.',
    category: 'beach',
    rating: 5.0,
    reviews: 189,
    featured: true,
    active: true
  },
  {
    name: 'Tokyo, Japan',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&h=400&fit=crop',
    price: '$1,800',
    duration: '6 Days / 5 Nights',
    description: 'Blend of traditional culture and cutting-edge technology.',
    category: 'international',
    rating: 4.7,
    reviews: 276,
    featured: false,
    active: true
  },
  {
    name: 'Santorini, Greece',
    image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=600&h=400&fit=crop',
    price: '$1,300',
    duration: '5 Days / 4 Nights',
    description: 'Stunning sunsets, white-washed buildings, and volcanic beaches.',
    category: 'beach',
    rating: 4.8,
    reviews: 198,
    featured: false,
    active: true
  },
  {
    name: 'New York, USA',
    image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=600&h=400&fit=crop',
    price: '$1,400',
    duration: '4 Days / 3 Nights',
    description: 'The city that never sleeps with world-class attractions and cuisine.',
    category: 'city',
    rating: 4.6,
    reviews: 334,
    featured: false,
    active: true
  }
]

const offersData = [
  {
    title: 'Dubai Luxury Escape',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop',
    description: '5 nights in a 5-star hotel with breakfast, city tour, and desert safari included.',
    originalPrice: '$2,000',
    price: '$1,400',
    discount: '30% OFF',
    badge: 'HOT DEAL',
    validUntil: new Date('2025-12-31'),
    active: true
  },
  {
    title: 'Paris Romance Package',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop',
    description: '4 nights with Eiffel Tower dinner, Seine river cruise, and museum passes.',
    originalPrice: '$2,400',
    price: '$1,800',
    discount: '25% OFF',
    badge: 'POPULAR',
    validUntil: new Date('2025-12-31'),
    active: true
  },
  {
    title: 'Maldives Paradise',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    description: '7 nights in overwater villa with all-inclusive dining and water sports.',
    originalPrice: '$5,000',
    price: '$3,000',
    discount: '40% OFF',
    badge: 'BEST VALUE',
    validUntil: new Date('2025-12-31'),
    active: true
  },
  {
    title: 'Tokyo Adventure',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&h=400&fit=crop',
    description: '6 nights with cultural tours, sumo wrestling, and Mount Fuji day trip.',
    originalPrice: '$2,500',
    price: '$2,000',
    discount: '20% OFF',
    badge: 'NEW',
    validUntil: new Date('2025-12-31'),
    active: true
  },
  {
    title: 'Santorini Getaway',
    image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=600&h=400&fit=crop',
    description: '5 nights with sunset cruise, wine tasting, and volcano tour included.',
    originalPrice: '$2,200',
    price: '$1,430',
    discount: '35% OFF',
    badge: 'LIMITED',
    validUntil: new Date('2025-11-30'),
    active: true
  },
  {
    title: 'New York City Break',
    image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=600&h=400&fit=crop',
    description: '4 nights with Broadway show, Statue of Liberty, and city pass included.',
    originalPrice: '$1,800',
    price: '$1,530',
    discount: '15% OFF',
    badge: 'TRENDING',
    validUntil: new Date('2025-12-31'),
    active: true
  }
]

const DestinationSchema = new mongoose.Schema({
  name: String,
  image: String,
  price: String,
  duration: String,
  description: String,
  category: String,
  rating: Number,
  reviews: Number,
  featured: Boolean,
  active: Boolean
}, { timestamps: true })

const OfferSchema = new mongoose.Schema({
  title: String,
  image: String,
  description: String,
  originalPrice: String,
  price: String,
  discount: String,
  badge: String,
  validUntil: Date,
  active: Boolean
}, { timestamps: true })

const Destination = mongoose.models.Destination || mongoose.model('Destination', DestinationSchema)
const Offer = mongoose.models.Offer || mongoose.model('Offer', OfferSchema)

async function seedDatabase() {
  try {
    console.log('🔌 Connecting to MongoDB...')
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB')

    // Clear existing data
    console.log('🗑️  Clearing existing data...')
    await Destination.deleteMany({})
    await Offer.deleteMany({})
    console.log('✅ Existing data cleared')

    // Insert destinations
    console.log('📍 Inserting destinations...')
    await Destination.insertMany(destinationsData)
    console.log(`✅ Inserted ${destinationsData.length} destinations`)

    // Insert offers
    console.log('🎁 Inserting offers...')
    await Offer.insertMany(offersData)
    console.log(`✅ Inserted ${offersData.length} offers`)

    console.log('\n🎉 Database seeded successfully!')
    console.log('\n📊 Summary:')
    console.log(`   - Destinations: ${destinationsData.length}`)
    console.log(`   - Offers: ${offersData.length}`)
    console.log('\n✅ You can now use the database in your application!')

    process.exit(0)
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  }
}

seedDatabase()
