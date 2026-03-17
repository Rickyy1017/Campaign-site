// Brand and Image Dimensions
export const BRAND_LOGO_DIMENSIONS = {
  width: 180,
  height: 60
}

export const ARTWORK_DIMENSIONS = {
  width: 480,
  height: 480
}

export const MERCH_IMAGE_DIMENSIONS = {
  width: 240,
  height: 240
}

export const SOCIAL_ICON_DIMENSIONS = {
  width: 20,
  height: 20
}

// Audio and Track Settings
export const MAX_SHUFFLES = 3
export const PREVIEW_DURATION = 30 // in seconds
export const TRACK_COUNT = 7
export const BONUS_TRACKS = 1

// Animation Durations
export const ANIMATION_DURATION = {
  fast: 0.2,
  normal: 0.3,
  slow: 0.6
}

// Social Media Links
export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/geniekg',
  twitter: 'https://x.com/geniekg',
  spotify: 'https://open.spotify.com/artist/geniekg',
  youtube: 'https://youtube.com/@geniekg'
}

// Investment Tiers
export const INVESTMENT_TIERS = [
  { 
    id: 'basic',
    amount: '1K',
    currency: 'NGN',
    bonus: '+ Early Access',
    features: ['Early Access', 'Digital Download']
  },
  {
    id: 'premium',
    amount: '1',
    currency: 'USD',
    bonus: '+ Exclusive Content',
    features: ['Early Access', 'Digital Download', 'Exclusive Content']
  },
  {
    id: 'vip',
    amount: '1',
    currency: 'EUR',
    bonus: '+ Special Edition',
    features: ['All Premium Features', 'Special Edition', 'Lifetime Updates']
  }
]

// Theme Colors
export const THEME_COLORS = {
  primary: {
    light: '#ef4444',  // red-500
    dark: '#dc2626'    // red-600
  },
  secondary: {
    light: '#22c55e',  // green-500
    dark: '#16a34a'    // green-600
  },
  accent: {
    light: '#f97316',  // orange-500
    dark: '#ea580c'    // orange-600
  }
}

// Breakpoints
export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
}

// API Endpoints (if needed)
export const API_ENDPOINTS = {
  base: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  tracks: '/tracks',
  merch: '/merch',
  investment: '/investment'
}

// Meta Data
export const SITE_META = {
  title: 'Scarface Republic',
  description: 'Join the movement. Experience the revolution in sound.',
  keywords: ['music', 'EP', 'investment', 'early access', 'exclusive content'],
  author: 'Genie KG'
}