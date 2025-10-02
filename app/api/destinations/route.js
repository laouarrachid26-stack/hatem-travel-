import { NextResponse } from 'next/server'
import { getDatabase } from '../../../lib/sqlite'

// GET all destinations
export async function GET(request) {
  try {
    const db = getDatabase()
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    
    let query = 'SELECT * FROM destinations WHERE active = 1'
    let params = []
    
    if (category && category !== 'all') {
      query += ' AND category = ?'
      params.push(category)
    }
    
    query += ' ORDER BY featured DESC, rating DESC'
    
    const destinations = db.prepare(query).all(...params)
    return NextResponse.json({ success: true, data: destinations })
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 })
  }
}

// POST create new destination
export async function POST(request) {
  try {
    const db = getDatabase()
    const body = await request.json()
    
    const stmt = db.prepare(`
      INSERT INTO destinations (name, image, price, duration, description, category, rating, reviews, featured, active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    
    const result = stmt.run(
      body.name,
      body.image,
      body.price,
      body.duration,
      body.description,
      body.category || 'international',
      body.rating || 4.5,
      body.reviews || 0,
      body.featured ? 1 : 0,
      body.active !== false ? 1 : 0
    )
    
    const destination = db.prepare('SELECT * FROM destinations WHERE id = ?').get(result.lastInsertRowid)
    
    return NextResponse.json({ success: true, data: destination }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 })
  }
}
