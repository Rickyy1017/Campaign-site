// Track Types
export interface Track {
    id: string;
    title: string;
    previewUrl: string;
    duration: number;
  }
  
  // Investment Types
  export interface InvestmentTier {
    id: string;
    amount: string;
    currency: 'NGN' | 'USD';
    description: string;
  }
  
  // Merch Types
  export interface MerchItem {
    id: string;
    name: string;
    description: string;
    image: string;
    type: 'tshirt' | 'hoodie';
    sizes: Array<'S' | 'M' | 'L' | 'XL'>;
  }
  
  // Form Types
  export interface InvestmentFormData {
    email: string;
    amount: string;
    timestamp: Date;
  }
  
  // Audio Player Types
  export interface PlayerState {
    isPlaying: boolean;
    currentTime: number;
    duration: number;
    shufflesRemaining: number;
  }