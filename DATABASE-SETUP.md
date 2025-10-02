# 🗄️ Database Setup Guide

## ✅ What's Been Created

Your travel website now has a **complete database system** with MongoDB!

---

## 📦 What's Installed

✅ **mongoose** - MongoDB ODM for Node.js

---

## 📁 Database Structure

```
lib/
└── mongodb.js              ✅ Database connection

models/
├── Booking.js              ✅ Booking model
├── Destination.js          ✅ Destination model
└── Offer.js                ✅ Offer model

app/api/
├── bookings/
│   └── route.js           ✅ Bookings API
├── destinations/
│   └── route.js           ✅ Destinations API
└── offers/
    └── route.js           ✅ Offers API

scripts/
└── seed-database.js       ✅ Database seeding script
```

---

## 🗃️ Database Models

### **1. Booking Model**
Stores customer booking requests:
```javascript
{
  name: String (required)
  phone: String (required)
  destination: String (required)
  travelDate: Date (required)
  status: 'pending' | 'confirmed' | 'cancelled'
  notes: String
  createdAt: Date
  updatedAt: Date
}
```

### **2. Destination Model**
Stores travel destinations:
```javascript
{
  name: String (required, unique)
  image: String (URL)
  price: String
  duration: String
  description: String
  category: 'international' | 'beach' | 'city' | 'adventure'
  rating: Number (0-5)
  reviews: Number
  featured: Boolean
  active: Boolean
  createdAt: Date
  updatedAt: Date
}
```

### **3. Offer Model**
Stores special offers:
```javascript
{
  title: String (required)
  image: String (URL)
  description: String
  originalPrice: String
  price: String
  discount: String
  badge: 'HOT DEAL' | 'POPULAR' | 'BEST VALUE' | 'NEW' | 'LIMITED' | 'TRENDING'
  validUntil: Date
  active: Boolean
  createdAt: Date
  updatedAt: Date
}
```

---

## 🚀 Setup Instructions

### **Step 1: Get MongoDB Database**

#### **Option A: MongoDB Atlas (Free Cloud - RECOMMENDED)**

1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free"
3. Create account
4. Create a **FREE cluster** (M0 Sandbox)
5. Create database user:
   - Username: `hatem-travel-admin`
   - Password: (generate strong password)
6. Add IP address: `0.0.0.0/0` (allow from anywhere)
7. Get connection string:
   - Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your password

**Example:**
```
mongodb+srv://hatem-travel-admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/hatem-travel?retryWrites=true&w=majority
```

#### **Option B: Local MongoDB**

1. Install MongoDB locally
2. Use: `mongodb://localhost:27017/hatem-travel`

---

### **Step 2: Create .env.local File**

1. In your project root, create a file named `.env.local`
2. Add your MongoDB connection string:

```env
MONGODB_URI=mongodb+srv://hatem-travel-admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/hatem-travel?retryWrites=true&w=majority
```

**IMPORTANT:** Replace with your actual connection string!

---

### **Step 3: Seed the Database**

Run this command to populate your database with initial data:

```bash
node scripts/seed-database.js
```

This will add:
- ✅ 6 Destinations
- ✅ 6 Special Offers

---

### **Step 4: Restart Dev Server**

```bash
npm run dev
```

---

## 🔌 API Endpoints

Your website now has these API endpoints:

### **Bookings**
- `GET /api/bookings` - Get all bookings
- `POST /api/bookings` - Create new booking

**Example POST:**
```javascript
fetch('/api/bookings', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    phone: '+213 697 65 20 05',
    destination: 'Dubai, UAE',
    travelDate: '2025-12-25'
  })
})
```

### **Destinations**
- `GET /api/destinations` - Get all destinations
- `GET /api/destinations?category=beach` - Filter by category
- `POST /api/destinations` - Create new destination

### **Offers**
- `GET /api/offers` - Get all offers
- `POST /api/offers` - Create new offer

---

## 🎯 How to Use Database in Pages

### **Example: Fetch Destinations**

```javascript
'use client'

import { useState, useEffect } from 'react'

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchDestinations() {
      try {
        const res = await fetch('/api/destinations')
        const data = await res.json()
        if (data.success) {
          setDestinations(data.data)
        }
      } catch (error) {
        console.error('Error fetching destinations:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchDestinations()
  }, [])

  if (loading) return <div>Loading...</div>

  return (
    <div>
      {destinations.map(dest => (
        <div key={dest._id}>{dest.name}</div>
      ))}
    </div>
  )
}
```

---

## 🛠️ Next Steps

### **Immediate:**
1. ✅ Install mongoose (Done)
2. ✅ Create database models (Done)
3. ✅ Create API routes (Done)
4. ⏳ Set up MongoDB Atlas account
5. ⏳ Create .env.local with connection string
6. ⏳ Run seed script
7. ⏳ Update pages to fetch from database

### **Optional Enhancements:**
- Add admin panel to manage data
- Add authentication
- Add image upload
- Add email notifications
- Add booking status tracking

---

## 📝 Quick Start Commands

```bash
# 1. Create .env.local file with your MongoDB URI
echo "MONGODB_URI=your_connection_string_here" > .env.local

# 2. Seed the database
node scripts/seed-database.js

# 3. Start dev server
npm run dev

# 4. Test API endpoints
# Visit: http://localhost:3000/api/destinations
# Visit: http://localhost:3000/api/offers
# Visit: http://localhost:3000/api/bookings
```

---

## 🔍 Testing the Database

### **Test Destinations API:**
Open browser: `http://localhost:3000/api/destinations`

Should return:
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "name": "Dubai, UAE",
      "price": "$1,200",
      ...
    }
  ]
}
```

### **Test Creating a Booking:**
Use browser console or Postman:
```javascript
fetch('http://localhost:3000/api/bookings', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Test User',
    phone: '+213 697 65 20 05',
    destination: 'Dubai, UAE',
    travelDate: '2025-12-25'
  })
})
.then(res => res.json())
.then(data => console.log(data))
```

---

## 🎯 Current Status

### ✅ **Database Infrastructure: COMPLETE**
- MongoDB connection setup
- 3 Models created (Booking, Destination, Offer)
- 3 API routes created
- Seed script ready

### ⏳ **What You Need to Do:**
1. Create MongoDB Atlas account (5 minutes)
2. Get connection string
3. Create `.env.local` file
4. Run seed script
5. Update pages to use API (optional - currently using static data)

---

## 💡 **Current vs Database**

### **Current (Static Data):**
- ✅ Works immediately
- ✅ No setup needed
- ❌ Can't change without code
- ❌ No booking storage

### **With Database:**
- ✅ Dynamic content
- ✅ Store all bookings
- ✅ Easy to update
- ✅ Admin panel possible
- ⏳ Requires setup

---

## 🆘 Troubleshooting

### **"Cannot connect to MongoDB"**
- Check your connection string in `.env.local`
- Ensure IP address is whitelisted in MongoDB Atlas
- Check username/password are correct

### **"Module not found: mongoose"**
```bash
npm install mongoose
```

### **"Database not seeding"**
- Ensure `.env.local` exists
- Check MongoDB URI is correct
- Run: `node scripts/seed-database.js`

---

## 📞 Need Help?

The database is set up and ready to use. You just need to:
1. Get MongoDB connection string
2. Create .env.local file
3. Run seed script

**Everything else is done!** 🎉

---

**Status:** ✅ Database infrastructure complete  
**Next:** Set up MongoDB Atlas and seed data
