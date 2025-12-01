import { Category } from '@home-business/shared';

export interface CategoryConfig {
  id: Category;
  name: string;
  icon: string;
  color: string;
  gradient: string;
  description: string;
  tagline: string;
}

// Categories available at launch
export const launchCategories: Category[] = [
  'happy-hour',
  'home-business',
  'food-trucks',
  'tutoring'
];

// Categories coming soon
export const comingSoonCategories: Category[] = [
  'kids-preneur',
  'garage-sales',
  'fitness',
  'handyman',
  'events',
  'lost-found',
  'farmers-market',
  'pet-services'
];

export const categories: Record<Category, CategoryConfig> = {
  'happy-hour': {
    id: 'happy-hour',
    name: 'Happy Hour',
    icon: '🍹',
    color: '#FF6B35',
    gradient: 'linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%)',
    description: 'Discover local deals and specials',
    tagline: 'Unwind nearby. Save more.'
  },
  'home-business': {
    id: 'home-business',
    name: 'Home Business',
    icon: '🏠',
    color: '#0066CC',
    gradient: 'linear-gradient(135deg, #0066CC 0%, #0080FF 100%)',
    description: 'Support local entrepreneurs',
    tagline: 'Your neighbor. Your service.'
  },
  'food-trucks': {
    id: 'food-trucks',
    name: 'Food Trucks',
    icon: '🚚',
    color: '#E74C3C',
    gradient: 'linear-gradient(135deg, #E74C3C 0%, #EC7063 100%)',
    description: 'Track mobile food vendors',
    tagline: 'Follow the flavor.'
  },
  'tutoring': {
    id: 'tutoring',
    name: 'Tutoring',
    icon: '📚',
    color: '#16A085',
    gradient: 'linear-gradient(135deg, #16A085 0%, #1ABC9C 100%)',
    description: 'Local tutors and lessons',
    tagline: 'Learn from your neighbors.'
  },
'kids-preneur': {
    id: 'kids-preneur',
    name: 'Kids-preneur',
    icon: '👶',
    color: '#9B59B6',
    gradient: 'linear-gradient(135deg, #9B59B6 0%, #B370CF 100%)',
    description: 'Empower young entrepreneurs',
    tagline: 'Made by kids. Loved by all.'
  },
  'garage-sales': {
    id: 'garage-sales',
    name: 'Garage Sales',
    icon: '🏷️',
    color: '#27AE60',
    gradient: 'linear-gradient(135deg, #27AE60 0%, #2ECC71 100%)',
    description: 'Find treasures in your neighborhood',
    tagline: 'One person clutter. Your treasure.'
  },
  'fitness': {
    id: 'fitness',
    name: 'Fitness Classes',
    icon: '💪',
    color: '#E67E22',
    gradient: 'linear-gradient(135deg, #E67E22 0%, #F39C12 100%)',
    description: 'Outdoor and home fitness',
    tagline: 'Get fit. Stay local.'
  },
  'handyman': {
    id: 'handyman',
    name: 'Handyman',
    icon: '🔧',
    color: '#95A5A6',
    gradient: 'linear-gradient(135deg, #95A5A6 0%, #BDC3C7 100%)',
    description: 'Local repairs and services',
    tagline: 'Fix it. Fast. Nearby.'
  },
  'events': {
    id: 'events',
    name: 'Local Events',
    icon: '🎉',
    color: '#8E44AD',
    gradient: 'linear-gradient(135deg, #8E44AD 0%, #9B59B6 100%)',
    description: 'Community gatherings',
    tagline: 'Your block. Your party.'
  },
  'lost-found': {
    id: 'lost-found',
    name: 'Lost & Found',
    icon: '🔍',
    color: '#34495E',
    gradient: 'linear-gradient(135deg, #34495E 0%, #5D6D7E 100%)',
    description: 'Community lost and found',
    tagline: 'Lost here. Found here.'
  },
    'farmers-market': {
    id: 'farmers-market',
    name: 'Farmers Market',
    icon: '🥕',
    color: '#F39C12',
    gradient: 'linear-gradient(135deg, #F39C12 0%, #F8C471 100%)',
    description: 'Fresh local produce',
    tagline: 'Farm to table. Neighbor to neighbor.'
  },
  'pet-services': {
    id: 'pet-services',
    name: 'Pet Services',
    icon: '🐾',
    color: '#3498DB',
    gradient: 'linear-gradient(135deg, #3498DB 0%, #5DADE2 100%)',
    description: 'Local pet care and walking',
    tagline: 'Your pet. Our neighborhood.'
  }  
};

export const getCategoryConfig = (category: Category): CategoryConfig => {
  return categories[category];
};

export const isLaunchCategory = (category: Category): boolean => {
  return launchCategories.includes(category);
};

export const isComingSoon = (category: Category): boolean => {
  return comingSoonCategories.includes(category);
};

export const getLaunchCategories = (): CategoryConfig[] => {
  return launchCategories.map(id => categories[id]);
};

export const getComingSoonCategories = (): CategoryConfig[] => {
  return comingSoonCategories.map(id => categories[id]);
};
  