'use client'

import { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext()

export const languages = {
  en: {
    code: 'en',
    name: 'English',
    flag: '🇺🇸'
  },
  fr: {
    code: 'fr',
    name: 'Français',
    flag: '🇫🇷'
  },
  ar: {
    code: 'ar',
    name: 'العربية',
    flag: '🇸🇦'
  },
  es: {
    code: 'es',
    name: 'Español',
    flag: '🇪🇸'
  }
}

export function LanguageProvider({ children }) {
  const [currentLanguage, setCurrentLanguage] = useState('en')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem('preferred-language')
    if (savedLanguage && languages[savedLanguage]) {
      setCurrentLanguage(savedLanguage)
    }
  }, [])

  const changeLanguage = (languageCode) => {
    if (languages[languageCode]) {
      setCurrentLanguage(languageCode)
      localStorage.setItem('preferred-language', languageCode)
      
      // Update document language and direction attributes
      if (typeof document !== 'undefined') {
        document.documentElement.lang = languageCode
        // Set RTL direction for Arabic
        document.documentElement.dir = languageCode === 'ar' ? 'rtl' : 'ltr'
      }
    }
  }

  const t = (key) => {
    return translations[currentLanguage]?.[key] || translations.en[key] || key
  }

  if (!mounted) {
    return null
  }

  return (
    <LanguageContext.Provider value={{
      currentLanguage,
      changeLanguage,
      t,
      languages,
      mounted
    }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

// Translation strings
export const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.destinations': 'Destinations',
    'nav.virtualTours': 'Virtual Tours',
    'nav.calculator': 'Calculator',
    'nav.offers': 'Offers',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.title': 'Discover Your Next Adventure',
    'hero.subtitle': 'Explore the world with our curated travel experiences',
    'hero.cta': 'Start Planning',
    
    // Features
    'features.bestPrices': 'Best Prices',
    'features.bestPricesDesc': 'Competitive rates with no hidden fees. Get the best value for your money.',
    'features.secureBooking': 'Secure Booking',
    'features.secureBookingDesc': 'Safe and secure payment methods. Your data is protected with us.',
    'features.support': '24/7 Support',
    'features.supportDesc': 'Round-the-clock customer service. We\'re here whenever you need us.',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'Something went wrong',
    'common.tryAgain': 'Try Again',
    'common.close': 'Close',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.search': 'Search',
    'common.book': 'Book Now',
    'common.learnMore': 'Learn More',
    'common.welcome': 'Welcome to',
    'common.readyToStart': 'Ready to Start Your Adventure?',
    'common.exploreDestinations': 'Explore our destinations and find your perfect getaway',
    'common.browseDestinations': 'Browse Destinations',
    'common.contactUs': 'Contact Us',
    
    // Hero Section
    'hero.subtitle': 'Your trusted partner for unforgettable journeys around the world. We specialize in creating personalized travel experiences that exceed all expectations.',
    
    // Quick Links
    'quickLinks.destinations': 'Destinations',
    'quickLinks.destinationsDesc': 'Explore our handpicked destinations',
    'quickLinks.virtualTours': 'Virtual Tours',
    'quickLinks.virtualToursDesc': 'Experience 360° virtual reality',
    'quickLinks.calculator': 'Trip Calculator',
    'quickLinks.calculatorDesc': 'Estimate your travel costs',
    'quickLinks.offers': 'Special Offers',
    'quickLinks.offersDesc': 'Exclusive deals and packages',
    'quickLinks.suggestions': 'Smart Suggestions',
    'quickLinks.suggestionsDesc': 'AI-powered trip recommendations',
    'quickLinks.loyalty': 'Loyalty Rewards',
    'quickLinks.loyaltyDesc': 'Earn points and unlock benefits',
    'quickLinks.blog': 'Travel Blog',
    'quickLinks.blogDesc': 'Tips and inspiring stories',
    'quickLinks.contact': 'Contact Us',
    'quickLinks.contactDesc': 'Get in touch with us',
    'quickLinks.explore': 'Explore →',
    
    // Services
    'services.flightBooking': 'Flight Booking',
    'services.hotelReservations': 'Hotel Reservations',
    'services.tourPackages': 'Tour Packages',
    'services.visaAssistance': 'Visa Assistance',
    
    // Footer
    'footer.quickLinks': 'Quick Links',
    'footer.services': 'Services',
    'footer.followUs': 'Follow Us',
    'footer.copyright': '© 2025 Hatem Travel. All rights reserved.',
  },
  
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.destinations': 'Destinations',
    'nav.virtualTours': 'Visites Virtuelles',
    'nav.calculator': 'Calculateur',
    'nav.offers': 'Offres',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.title': 'Découvrez Votre Prochaine Aventure',
    'hero.subtitle': 'Explorez le monde avec nos expériences de voyage sélectionnées',
    'hero.cta': 'Commencer à Planifier',
    
    // Features
    'features.bestPrices': 'Meilleurs Prix',
    'features.bestPricesDesc': 'Tarifs compétitifs sans frais cachés. Obtenez le meilleur rapport qualité-prix.',
    'features.secureBooking': 'Réservation Sécurisée',
    'features.secureBookingDesc': 'Méthodes de paiement sûres et sécurisées. Vos données sont protégées.',
    'features.support': 'Support 24/7',
    'features.supportDesc': 'Service client 24h/24. Nous sommes là quand vous en avez besoin.',
    
    // Common
    'common.loading': 'Chargement...',
    'common.error': 'Quelque chose s\'est mal passé',
    'common.tryAgain': 'Réessayer',
    'common.close': 'Fermer',
    'common.save': 'Sauvegarder',
    'common.cancel': 'Annuler',
    'common.search': 'Rechercher',
    'common.book': 'Réserver Maintenant',
    'common.learnMore': 'En Savoir Plus',
    'common.welcome': 'Bienvenue chez',
    'common.readyToStart': 'Prêt à Commencer Votre Aventure?',
    'common.exploreDestinations': 'Explorez nos destinations et trouvez votre escapade parfaite',
    'common.browseDestinations': 'Parcourir les Destinations',
    'common.contactUs': 'Nous Contacter',
    
    // Hero Section
    'hero.subtitle': 'Votre partenaire de confiance pour des voyages inoubliables à travers le monde. Nous nous spécialisons dans la création d\'expériences de voyage personnalisées qui dépassent toutes les attentes.',
    
    // Quick Links
    'quickLinks.destinations': 'Destinations',
    'quickLinks.destinationsDesc': 'Explorez nos destinations sélectionnées',
    'quickLinks.virtualTours': 'Visites Virtuelles',
    'quickLinks.virtualToursDesc': 'Expérience de réalité virtuelle 360°',
    'quickLinks.calculator': 'Calculateur de Voyage',
    'quickLinks.calculatorDesc': 'Estimez vos coûts de voyage',
    'quickLinks.offers': 'Offres Spéciales',
    'quickLinks.offersDesc': 'Offres exclusives et forfaits',
    'quickLinks.suggestions': 'Suggestions Intelligentes',
    'quickLinks.suggestionsDesc': 'Recommandations de voyage par IA',
    'quickLinks.loyalty': 'Récompenses de Fidélité',
    'quickLinks.loyaltyDesc': 'Gagnez des points et débloquez des avantages',
    'quickLinks.blog': 'Blog de Voyage',
    'quickLinks.blogDesc': 'Conseils et histoires inspirantes',
    'quickLinks.contact': 'Nous Contacter',
    'quickLinks.contactDesc': 'Entrez en contact avec nous',
    'quickLinks.explore': 'Explorer →',
    
    // Services
    'services.flightBooking': 'Réservation de Vols',
    'services.hotelReservations': 'Réservations d\'Hôtels',
    'services.tourPackages': 'Forfaits Touristiques',
    'services.visaAssistance': 'Assistance Visa',
    
    // Footer
    'footer.quickLinks': 'Liens Rapides',
    'footer.services': 'Services',
    'footer.followUs': 'Suivez-Nous',
    'footer.copyright': '© 2025 Hatem Travel. Tous droits réservés.',
  },
  
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.destinations': 'الوجهات',
    'nav.virtualTours': 'الجولات الافتراضية',
    'nav.calculator': 'الحاسبة',
    'nav.offers': 'العروض',
    'nav.blog': 'المدونة',
    'nav.contact': 'اتصل بنا',
    
    // Hero Section
    'hero.title': 'اكتشف مغامرتك القادمة',
    'hero.subtitle': 'استكشف العالم مع تجارب السفر المنتقاة لدينا',
    'hero.cta': 'ابدأ التخطيط',
    
    // Features
    'features.bestPrices': 'أفضل الأسعار',
    'features.bestPricesDesc': 'أسعار تنافسية بدون رسوم خفية. احصل على أفضل قيمة لأموالك.',
    'features.secureBooking': 'حجز آمن',
    'features.secureBookingDesc': 'طرق دفع آمنة ومضمونة. بياناتك محمية معنا.',
    'features.support': 'دعم 24/7',
    'features.supportDesc': 'خدمة عملاء على مدار الساعة. نحن هنا عندما تحتاجنا.',
    
    // Common
    'common.loading': 'جاري التحميل...',
    'common.error': 'حدث خطأ ما',
    'common.tryAgain': 'حاول مرة أخرى',
    'common.close': 'إغلاق',
    'common.save': 'حفظ',
    'common.cancel': 'إلغاء',
    'common.search': 'بحث',
    'common.book': 'احجز الآن',
    'common.learnMore': 'اعرف المزيد',
    'common.welcome': 'مرحباً بك في',
    'common.readyToStart': 'هل أنت مستعد لبدء مغامرتك؟',
    'common.exploreDestinations': 'استكشف وجهاتنا واعثر على رحلتك المثالية',
    'common.browseDestinations': 'تصفح الوجهات',
    'common.contactUs': 'اتصل بنا',
    
    // Hero Section
    'hero.subtitle': 'شريكك الموثوق للرحلات التي لا تُنسى حول العالم. نحن متخصصون في إنشاء تجارب سفر شخصية تفوق كل التوقعات.',
    
    // Quick Links
    'quickLinks.destinations': 'الوجهات',
    'quickLinks.destinationsDesc': 'استكشف وجهاتنا المختارة بعناية',
    'quickLinks.virtualTours': 'الجولات الافتراضية',
    'quickLinks.virtualToursDesc': 'تجربة الواقع الافتراضي 360°',
    'quickLinks.calculator': 'حاسبة الرحلة',
    'quickLinks.calculatorDesc': 'احسب تكاليف سفرك',
    'quickLinks.offers': 'العروض الخاصة',
    'quickLinks.offersDesc': 'صفقات حصرية وباقات',
    'quickLinks.suggestions': 'الاقتراحات الذكية',
    'quickLinks.suggestionsDesc': 'توصيات السفر بالذكاء الاصطناعي',
    'quickLinks.loyalty': 'مكافآت الولاء',
    'quickLinks.loyaltyDesc': 'اكسب النقاط واحصل على المزايا',
    'quickLinks.blog': 'مدونة السفر',
    'quickLinks.blogDesc': 'نصائح وقصص ملهمة',
    'quickLinks.contact': 'اتصل بنا',
    'quickLinks.contactDesc': 'تواصل معنا',
    'quickLinks.explore': '← استكشف',
    
    // Services
    'services.flightBooking': 'حجز الطيران',
    'services.hotelReservations': 'حجوزات الفنادق',
    'services.tourPackages': 'باقات السياحة',
    'services.visaAssistance': 'مساعدة التأشيرة',
    
    // Footer
    'footer.quickLinks': 'روابط سريعة',
    'footer.services': 'الخدمات',
    'footer.followUs': 'تابعنا',
    'footer.copyright': '© 2025 حاتم ترافل. جميع الحقوق محفوظة.',
  },
  
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.destinations': 'Destinos',
    'nav.virtualTours': 'Tours Virtuales',
    'nav.calculator': 'Calculadora',
    'nav.offers': 'Ofertas',
    'nav.blog': 'Blog',
    'nav.contact': 'Contacto',
    
    // Hero Section
    'hero.title': 'Descubre Tu Próxima Aventura',
    'hero.subtitle': 'Explora el mundo con nuestras experiencias de viaje seleccionadas',
    'hero.cta': 'Comenzar a Planificar',
    
    // Features
    'features.bestPrices': 'Mejores Precios',
    'features.bestPricesDesc': 'Tarifas competitivas sin cargos ocultos. Obtén el mejor valor por tu dinero.',
    'features.secureBooking': 'Reserva Segura',
    'features.secureBookingDesc': 'Métodos de pago seguros y protegidos. Tus datos están seguros con nosotros.',
    'features.support': 'Soporte 24/7',
    'features.supportDesc': 'Servicio al cliente las 24 horas. Estamos aquí cuando nos necesites.',
    
    // Common
    'common.loading': 'Cargando...',
    'common.error': 'Algo salió mal',
    'common.tryAgain': 'Intentar de Nuevo',
    'common.close': 'Cerrar',
    'common.save': 'Guardar',
    'common.cancel': 'Cancelar',
    'common.search': 'Buscar',
    'common.book': 'Reservar Ahora',
    'common.learnMore': 'Saber Más',
    'common.welcome': 'Bienvenido a',
    'common.readyToStart': '¿Listo para Comenzar tu Aventura?',
    'common.exploreDestinations': 'Explora nuestros destinos y encuentra tu escapada perfecta',
    'common.browseDestinations': 'Explorar Destinos',
    'common.contactUs': 'Contáctanos',
    
    // Hero Section
    'hero.subtitle': 'Tu socio de confianza para viajes inolvidables alrededor del mundo. Nos especializamos en crear experiencias de viaje personalizadas que superan todas las expectativas.',
    
    // Quick Links
    'quickLinks.destinations': 'Destinos',
    'quickLinks.destinationsDesc': 'Explora nuestros destinos seleccionados',
    'quickLinks.virtualTours': 'Tours Virtuales',
    'quickLinks.virtualToursDesc': 'Experiencia de realidad virtual 360°',
    'quickLinks.calculator': 'Calculadora de Viaje',
    'quickLinks.calculatorDesc': 'Estima los costos de tu viaje',
    'quickLinks.offers': 'Ofertas Especiales',
    'quickLinks.offersDesc': 'Ofertas exclusivas y paquetes',
    'quickLinks.suggestions': 'Sugerencias Inteligentes',
    'quickLinks.suggestionsDesc': 'Recomendaciones de viaje con IA',
    'quickLinks.loyalty': 'Recompensas de Lealtad',
    'quickLinks.loyaltyDesc': 'Gana puntos y desbloquea beneficios',
    'quickLinks.blog': 'Blog de Viajes',
    'quickLinks.blogDesc': 'Consejos e historias inspiradoras',
    'quickLinks.contact': 'Contáctanos',
    'quickLinks.contactDesc': 'Ponte en contacto con nosotros',
    'quickLinks.explore': 'Explorar →',
    
    // Services
    'services.flightBooking': 'Reserva de Vuelos',
    'services.hotelReservations': 'Reservas de Hoteles',
    'services.tourPackages': 'Paquetes Turísticos',
    'services.visaAssistance': 'Asistencia de Visa',
    
    // Footer
    'footer.quickLinks': 'Enlaces Rápidos',
    'footer.services': 'Servicios',
    'footer.followUs': 'Síguenos',
    'footer.copyright': '© 2025 Hatem Travel. Todos los derechos reservados.',
  }
}
