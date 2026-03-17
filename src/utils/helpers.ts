import { InvestmentTier } from '@/types'

// Format time for audio player (converts seconds to MM:SS format)
export const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };
  
  // Validate email format
  export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  
  // Format currency based on type
  export const formatCurrency = (amount: string, currency: 'NGN' | 'USD'): string => {
    switch (currency) {
      case 'NGN':
        return `₦${amount}`;
      case 'USD':
        return `$${amount}`;
      default:
        return amount;
    }
  };
  
  // Generate a unique ID for tracks/items
  export const generateId = (): string => {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  };
  
  // Shuffle array (for track preview randomization)
  export const shuffleArray = <T>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };
  
  // Local storage helpers
  export const storage = {
    set: (key: string, value: any) => {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        console.error('Error saving to localStorage:', error);
      }
    },
    
    get: (key: string) => {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
      } catch (error) {
        console.error('Error reading from localStorage:', error);
        return null;
      }
    },
    
    remove: (key: string) => {
      try {
        localStorage.removeItem(key);
      } catch (error) {
        console.error('Error removing from localStorage:', error);
      }
    }
  };
  
  // Track preview constants
  export const PREVIEW_DURATION = 30; // seconds
  export const MAX_SHUFFLES = 3;
  
  // Investment constants
  export const INVESTMENT_TIERS: InvestmentTier[] = [
    {
      id: '1',
      amount: '1K',
      currency: 'NGN',
      description: 'Basic Package'
    },
    {
      id: '2',
      amount: '1',
      currency: 'USD',
      description: 'Standard Package'
    },
    {
      id: '3',
      amount: '1',
      currency: 'USD',
      description: 'Premium Package'
    }
  ];