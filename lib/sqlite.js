import Database from 'better-sqlite3'
import path from 'path'

const dbPath = path.join(process.cwd(), 'hatem-travel.db')
let db = null

export function getDatabase() {
  if (!db) {
    db = new Database(dbPath, { verbose: console.log })
    
    // Create tables if they don't exist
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
  }
  
  return db
}

export function closeDatabase() {
  if (db) {
    db.close()
    db = null
  }
}
