import { NextResponse } from 'next/server'
import { getDatabase } from '../../../lib/sqlite'

// GET all offers
export async function GET() {
  try {
    const db = getDatabase()
    const offers = db.prepare('SELECT * FROM offers WHERE active = 1 ORDER BY createdAt DESC').all()
    return NextResponse.json({ success: true, data: offers })
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 })
  }
}

// POST create new offer
export async function POST(request) {
  try {
    const db = getDatabase()
    const body = await request.json()
    
    const stmt = db.prepare(`
      INSERT INTO offers (title, image, description, originalPrice, price, discount, badge, validUntil, active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    
    const result = stmt.run(
      body.title,
      body.image,
      body.description,
      body.originalPrice,
      body.price,
      body.discount,
      body.badge || 'NEW',
      body.validUntil || null,
      body.active !== false ? 1 : 0
    )
    
    const offer = db.prepare('SELECT * FROM offers WHERE id = ?').get(result.lastInsertRowid)
    
    return NextResponse.json({ success: true, data: offer }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 })
  }
}
