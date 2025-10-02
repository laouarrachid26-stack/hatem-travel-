# ✈️ Hatem Travel - Modern Travel Agency Website

A beautiful, feature-rich travel agency website built with Next.js 14, featuring standalone pages, MongoDB database integration, WhatsApp booking system, and a complete admin panel.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![React](https://img.shields.io/badge/React-18-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-blue)

## ✨ Features

### 🌐 **Standalone Pages**
- **Home** (`/`) - Welcome section with features and quick links
- **Destinations** (`/destinations`) - Browse destinations with search & filters
- **Services** (`/services`) - Complete travel services showcase
- **About** (`/about`) - Company story, mission, vision & values
- **Special Offers** (`/offers`) - Exclusive deals with discounts
- **Contact** (`/contact`) - Working contact form with WhatsApp integration

### 🗄️ **Database Integration**
- MongoDB with Mongoose ODM
- Store customer bookings
- Manage destinations dynamically
- Track special offers
- Admin panel to view all data

### 📱 **Smart Features**
- Real-time destination search & filtering
- WhatsApp direct booking integration
- Form submissions saved to database
- Pre-filled forms from other pages
- Responsive design (mobile, tablet, desktop)
- Dark mode support

### 🎨 **Modern UI/UX**
- Framer Motion animations
- Beautiful gradient designs
- Smooth page transitions
- Interactive hover effects
- Professional typography
- Accessible components

## 🛠️ Tech Stack

- **Next.js 14** - React framework with App Router
- **React 18** - UI library with hooks
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **TailwindCSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Next Themes** - Dark mode support
- **AOS** - Scroll animations

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/laouarrachid26-stack/hatem-travel-.git
cd hatem-travel-
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
```bash
# Copy the example env file
cp .env.example .env.local

# Edit .env.local and add your MongoDB connection string
MONGODB_URI=your_mongodb_connection_string_here
```

4. **Seed the database (optional):**
```bash
npm run seed
```

5. **Run the development server:**
```bash
npm run dev
```

6. **Open your browser:**
Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
hatem-travel-/
├── app/
│   ├── page.js                 # Home page
│   ├── destinations/
│   │   └── page.js            # Destinations page
│   ├── services/
│   │   └── page.js            # Services page
│   ├── about/
│   │   └── page.js            # About page
│   ├── offers/
│   │   └── page.js            # Offers page
│   ├── contact/
│   │   └── page.js            # Contact page
│   ├── admin/
│   │   └── bookings/
│   │       └── page.js        # Admin panel
│   ├── api/
│   │   ├── bookings/
│   │   │   └── route.js       # Bookings API
│   │   ├── destinations/
│   │   │   └── route.js       # Destinations API
│   │   └── offers/
│   │       └── route.js       # Offers API
│   ├── layout.js              # Root layout
│   └── globals.css            # Global styles
├── components/
│   ├── Navbar.js              # Navigation bar
│   ├── Hero.js                # Hero section
│   ├── BookingForm.js         # Booking form
│   ├── TestimonialsSlider.js  # Testimonials
│   ├── StatsSection.js        # Statistics
│   ├── GoogleMap.js           # Map component
│   ├── Newsletter.js          # Newsletter signup
│   ├── Partners.js            # Partner logos
│   └── ThemeProvider.js       # Dark mode provider
├── lib/
│   └── mongodb.js             # Database connection
├── models/
│   ├── Booking.js             # Booking model
│   ├── Destination.js         # Destination model
│   └── Offer.js               # Offer model
├── scripts/
│   └── seed-database.js       # Database seeding
├── public/                    # Static assets
├── .env.example               # Environment template
├── package.json               # Dependencies
└── README.md                  # This file
```

## Key Implementation Details

### Client Component

The main page uses `'use client'` directive at the top to enable client-side features:

```javascript
'use client'

import { useState } from 'react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('home')
  // ...
}
```

### Tab Switching

Tabs are switched using React state without any page navigation:

```javascript
<button
  onClick={() => setActiveTab(tab.id)}
  className={activeTab === tab.id ? 'active-styles' : 'inactive-styles'}
>
  {tab.label}
</button>
```

### Content Rendering

Different content is rendered based on the active tab using a switch statement:

```javascript
const renderContent = () => {
  switch (activeTab) {
    case 'home':
      return <HomeContent />
    case 'about':
      return <AboutContent />
    // ...
  }
}
```

## Customization

### Changing Tab Content

Edit the `renderContent()` function in `app/page.js` to modify the content for each tab.

### Adding New Tabs

1. Add a new tab object to the `tabs` array:
```javascript
const tabs = [
  // existing tabs...
  { id: 'newtab', label: 'New Tab' }
]
```

2. Add a new case in the `renderContent()` switch statement:
```javascript
case 'newtab':
  return <YourNewContent />
```

### Styling

- **Global styles**: Edit `app/globals.css`
- **Tailwind config**: Modify `tailwind.config.js`
- **Component styles**: Use Tailwind classes in JSX

## Build for Production

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Fast page loads with Next.js optimization
- Client-side tab switching (no page reloads)
- Optimized images with Next.js Image component support
- Minimal JavaScript bundle

## License

Free to use for personal and commercial projects.

## 📚 Documentation

- **QUICK-DATABASE-SETUP.md** - 5-minute database setup guide
- **DATABASE-SETUP.md** - Complete database documentation
- **FORM-SUBMISSION-GUIDE.md** - Form submission details
- **GITHUB-PUSH-GUIDE.md** - Git and GitHub instructions
- **STANDALONE-PAGES.md** - Page structure documentation

## 🔗 Important Links

- **Website:** http://localhost:3000
- **Admin Panel:** http://localhost:3000/admin/bookings
- **API Docs:** See `DATABASE-SETUP.md`
- **Repository:** https://github.com/laouarrachid26-stack/hatem-travel-

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For questions or issues:
- **WhatsApp:** +213 697 65 20 05
- **Email:** info@hatemtravel.com
- **GitHub Issues:** https://github.com/laouarrachid26-stack/hatem-travel-/issues

---

**Built with ❤️ using Next.js 14, React 18, and MongoDB** 🚀

© 2025 Hatem Travel. All rights reserved.
