import { Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'grocery',
    name: 'Grocery Stores',
    emoji: '🛒',
    keywords: ['walmart', 'grocery', 'supermarket', 'food', 'metro', 'loblaws', 'no frills'],
    color: '#10B981', // Green
  },
  {
    id: 'restaurant',
    name: 'Restaurants',
    emoji: '🍽️',
    keywords: ['restaurant', 'food', 'dining', 'cafe', 'eatery', 'mcdonald', 'tim hortons', 'pizza', 'rex den'],
    color: '#F59E0B', // Amber
  },
  {
    id: 'barber',
    name: 'Barber Shops',
    emoji: '💇',
    keywords: ['barber', 'salon', 'haircut', 'hair', 'grooming'],
    color: '#8B5CF6', // Purple
  },
  {
    id: 'coffee',
    name: 'Coffee Shops',
    emoji: '☕',
    keywords: ['coffee', 'starbucks', 'cafe', 'tim hortons', 'second cup', 'chatime', 'tea'],
    color: '#78350F', // Brown
  },
  {
    id: 'pharmacy',
    name: 'Pharmacies',
    emoji: '💊',
    keywords: ['pharmacy', 'shoppers', 'drug', 'rexall', 'medicine'],
    color: '#DC2626', // Red
  },
  {
    id: 'gym',
    name: 'Gyms & Sports',
    emoji: '💪',
    keywords: ['gym', 'fitness', 'workout', 'goodlife', 'planet fitness', 'pan am', 'tpasc', 'sports', 'athletics'],
    color: '#059669', // Emerald
  },
  {
    id: 'library',
    name: 'Libraries & Study',
    emoji: '📚',
    keywords: ['library', 'study', 'books', 'research', 'quiet', 'reading'],
    color: '#3B82F6', // Blue
  },
  {
    id: 'nature',
    name: 'Nature & Trails',
    emoji: '🌲',
    keywords: ['trail', 'valley', 'nature', 'park', 'outdoor', 'highland', 'creek', 'walk'],
    color: '#16A34A', // Forest Green
  },
  {
    id: 'recreation',
    name: 'Recreation',
    emoji: '🎯',
    keywords: ['recreation', 'dance', 'studio', 'activity', 'club', 'fun'],
    color: '#EC4899', // Pink
  },
];

export function findCategoryByKeyword(query: string): Category | undefined {
  const lowerQuery = query.toLowerCase();
  return categories.find(cat => 
    cat.keywords.some(keyword => lowerQuery.includes(keyword))
  );
}