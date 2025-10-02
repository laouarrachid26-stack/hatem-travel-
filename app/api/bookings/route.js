import { NextResponse } from 'next/server'
import { getDatabase } from '../../../lib/sqlite'

// GET all bookings
export async function GET() {
  try {
    const db = getDatabase()
    const bookings = db.prepare('SELECT * FROM bookings ORDER BY createdAt DESC').all()
    return NextResponse.json({ success: true, data: bookings })
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 })
  }
}

// POST create new booking
export async function POST(request) {
  try {
    const db = getDatabase()
    const body = await request.json()
    
    const stmt = db.prepare(`
      INSERT INTO bookings (name, phone, destination, travelDate, status, notes)
      VALUES (?, ?, ?, ?, ?, ?)
    `)
    
    const result = stmt.run(
      body.name,
      body.phone,
      body.destination,
      body.travelDate,
      body.status || 'pending',
      body.notes || null
    )
    
    const booking = db.prepare('SELECT * FROM bookings WHERE id = ?').get(result.lastInsertRowid)
    
    return NextResponse.json({ success: true, data: booking }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 })
  }
}
