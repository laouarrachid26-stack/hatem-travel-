// Run this script to populate your SQLite database with initial data
// Usage: node scripts/seed-sqlite.js

const Database = require('better-sqlite3')
const path = require('path')

const dbPath = path.join(process.cwd(), 'hatem-travel.db')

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
    featured: 1,
    active: 1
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
    featured: 1,
    active: 1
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
    featured: 1,
    active: 1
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
    featured: 0,
    active: 1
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
    featured: 0,
    active: 1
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
    featured: 0,
    active: 1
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
    validUntil: '2025-12-31',
    active: 1
  },
  {
    title: 'Paris Romance Package',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop',
    description: '4 nights with Eiffel Tower dinner, Seine river cruise, and museum passes.',
    originalPrice: '$2,400',
    price: '$1,800',
    discount: '25% OFF',
    badge: 'POPULAR',
    validUntil: '2025-12-31',
    active: 1
  },
  {
    title: 'Maldives Paradise',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    description: '7 nights in overwater villa with all-inclusive dining and water sports.',
    originalPrice: '$5,000',
    price: '$3,000',
    discount: '40% OFF',
    badge: 'BEST VALUE',
    validUntil: '2025-12-31',
    active: 1
  },
  {
    title: 'Tokyo Adventure',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&h=400&fit=crop',
    description: '6 nights with cultural tours, sumo wrestling, and Mount Fuji day trip.',
    originalPrice: '$2,500',
    price: '$2,000',
    discount: '20% OFF',
    badge: 'NEW',
    validUntil: '2025-12-31',
    active: 1
  },
  {
    title: 'Santorini Getaway',
    image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=600&h=400&fit=crop',
    description: '5 nights with sunset cruise, wine tasting, and volcano tour included.',
    originalPrice: '$2,200',
    price: '$1,430',
    discount: '35% OFF',
    badge: 'LIMITED',
    validUntil: '2025-11-30',
    active: 1
  },
  {
    title: 'New York City Break',
    image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=600&h=400&fit=crop',
    description: '4 nights with Broadway show, Statue of Liberty, and city pass included.',
    originalPrice: '$1,800',
    price: '$1,530',
    discount: '15% OFF',
    badge: 'TRENDING',
    validUntil: '2025-12-31',
    active: 1
  }
]

async function seedDatabase() {
  try {
    console.log('🔌 Connecting to SQLite database...')
    const db = new Database(dbPath)
    console.log('✅ Connected to SQLite database')

    // Create tables if they don't exist
    console.log('📋 Creating tables...')
    db.exec(`
      CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        phone TEXT NOT NULL,
        destination TEXT NOT NULL,
        travelDate TEXT NOT NULL,
        status TEXT DEFAULT 'pending',
        notes TEXT,
        createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
        updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS destinations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        image TEXT NOT NULL,
        price TEXT NOT NULL,
        duration TEXT NOT NULL,
        description TEXT NOT NULL,
        category TEXT DEFAULT 'international',
        rating REAL DEFAULT 4.5,
        reviews INTEGER DEFAULT 0,
        featured INTEGER DEFAULT 0,
        active INTEGER DEFAULT 1,
        createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
        updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS offers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        image TEXT NOT NULL,
        description TEXT NOT NULL,
        originalPrice TEXT NOT NULL,
        price TEXT NOT NULL,
        discount TEXT NOT NULL,
        badge TEXT DEFAULT 'NEW',
        validUntil TEXT,
        active INTEGER DEFAULT 1,
        createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
        updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
      );
    `)
    console.log('✅ Tables created')

    // Clear existing data
    console.log('🗑️  Clearing existing data...')
    db.exec('DELETE FROM destinations')
    db.exec('DELETE FROM offers')
    db.exec('DELETE FROM bookings')
    console.log('✅ Existing data cleared')

    // Insert destinations
    console.log('📍 Inserting destinations...')
    const destStmt = db.prepare(`
      INSERT INTO destinations (name, image, price, duration, description, category, rating, reviews, featured, active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    
    for (const dest of destinationsData) {
      destStmt.run(
        dest.name,
        dest.image,
        dest.price,
        dest.duration,
        dest.description,
        dest.category,
        dest.rating,
        dest.reviews,
        dest.featured,
        dest.active
      )
    }
    console.log(`✅ Inserted ${destinationsData.length} destinations`)

    // Insert offers
    console.log('🎁 Inserting offers...')
    const offerStmt = db.prepare(`
      INSERT INTO offers (title, image, description, originalPrice, price, discount, badge, validUntil, active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    
    for (const offer of offersData) {
      offerStmt.run(
        offer.title,
        offer.image,
        offer.description,
        offer.originalPrice,
        offer.price,
        offer.discount,
        offer.badge,
        offer.validUntil,
        offer.active
      )
    }
    console.log(`✅ Inserted ${offersData.length} offers`)

    console.log('\n🎉 Database seeded successfully!')
    console.log('\n📊 Summary:')
    console.log(`   - Destinations: ${destinationsData.length}`)
    console.log(`   - Offers: ${offersData.length}`)
    console.log(`   - Database file: ${dbPath}`)
    console.log('\n✅ You can now use the database in your application!')

    db.close()
    process.exit(0)
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  }
}

seedDatabase()
