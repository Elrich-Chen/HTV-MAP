import { Location, BusyPeriod } from '@/types';

// Helper to generate realistic busy schedules
function generateBusySchedule(peakHours: number[], type: 'grocery' | 'restaurant' | 'barber' | 'coffee' | 'pharmacy' | 'gym' | 'library' | 'nature' | 'recreation'): BusyPeriod[] {
  const schedule: BusyPeriod[] = [];
  
  for (let hour = 0; hour < 24; hour++) {
    let status: 'quiet' | 'moderate' | 'busy' = 'quiet';
    let estimatedPeople = 5;
    
    if (peakHours.includes(hour)) {
      status = 'busy';
      estimatedPeople = type === 'grocery' ? 45 : type === 'restaurant' ? 35 : type === 'library' ? 60 : type === 'gym' ? 50 : type === 'nature' ? 15 : 25;
    } else if (Math.abs(peakHours.find(p => Math.abs(p - hour) <= 1) ?? -10 - hour) <= 1) {
      status = 'moderate';
      estimatedPeople = type === 'grocery' ? 25 : type === 'restaurant' ? 20 : type === 'library' ? 35 : type === 'gym' ? 30 : type === 'nature' ? 8 : 15;
    } else {
      estimatedPeople = type === 'grocery' ? 8 : type === 'restaurant' ? 5 : type === 'library' ? 10 : type === 'gym' ? 8 : type === 'nature' ? 3 : 3;
    }
    
    schedule.push({ hour, status, estimatedPeople });
  }
  
  return schedule;
}

export const locations: Location[] = [
  // ========== UTSC CAMPUS LOCATIONS (NEW) ==========
  
  // UTSC Library
  {
    id: 'utsc-library',
    name: 'UTSC Library',
    category: 'library',
    emoji: '📚',
    lat: 43.7841,
    lng: -79.1871,
    address: '1265 Military Trail, Scarborough',
    description: 'World-class collection of books, study nooks, individual study rooms, printing facilities, and mindfulness space under the stairs',
    busySchedule: generateBusySchedule([10, 11, 14, 15, 16, 17, 18], 'library'),
  },
  
  // Valley Land Trail
  {
    id: 'valley-trail',
    name: 'Valley Land Trail',
    category: 'nature',
    emoji: '🌲',
    lat: 43.7835,
    lng: -79.1880,
    address: 'UTSC Campus - Valley Access',
    description: '500m accessible trail to Highland Creek Valley with charging stations, LED lighting, lookout points. Great for wildlife spotting including deer!',
    busySchedule: generateBusySchedule([12, 13, 16, 17], 'nature'),
  },
  
  // Highland Creek Valley
  {
    id: 'highland-creek',
    name: 'Highland Creek Valley',
    category: 'nature',
    emoji: '🏞️',
    lat: 43.7825,
    lng: -79.1890,
    address: 'Highland Creek Valley - UTSC Back Campus',
    description: 'Beautiful natural valley, photographer\'s paradise with abundant wildlife. Access to soccer field, rugby diamond, and cricket ground',
    busySchedule: generateBusySchedule([14, 15, 16, 17], 'nature'),
  },
  
  // Toronto Pan Am Sports Centre
  {
    id: 'tpasc',
    name: 'Toronto Pan Am Sports Centre',
    category: 'gym',
    emoji: '🏊',
    lat: 43.7848,
    lng: -79.1883,
    address: '875 Morningside Ave, Scarborough',
    description: '365,000 sq ft facility with 2 Olympic pools, diving tank, indoor track, weight rooms, climbing wall, and flexible gym space',
    busySchedule: generateBusySchedule([7, 8, 17, 18, 19], 'gym'),
  },
  
  // Dance Studio
  {
    id: 'dance-studio',
    name: 'Dance Studio',
    category: 'recreation',
    emoji: '💃',
    lat: 43.7843,
    lng: -79.1869,
    address: 'UTSC Student Centre',
    description: 'Liberating space to meet different students, make friends, and discover pure talent through dancing',
    busySchedule: generateBusySchedule([16, 17, 18, 19], 'recreation'),
  },
  
  // Group Fitness Classes
  {
    id: 'fitness-classes',
    name: 'Group Fitness Classes',
    category: 'gym',
    emoji: '🥋',
    lat: 43.7846,
    lng: -79.1875,
    address: 'UTSC Athletic Centre',
    description: 'Kickboxing, Karate, MMA conditioning, and various martial arts programs',
    busySchedule: generateBusySchedule([17, 18, 19, 20], 'gym'),
  },
  
  // Rex's Den
  {
    id: 'rexs-den',
    name: "Rex's Den",
    category: 'restaurant',
    emoji: '🍔',
    lat: 43.7844,
    lng: -79.1868,
    address: 'UTSC Student Centre',
    description: 'Popular campus eatery and hangout spot for students between classes',
    busySchedule: generateBusySchedule([12, 13, 17, 18], 'restaurant'),
  },
  
  // Chatime UTSC
  {
    id: 'chatime-utsc',
    name: 'Chatime',
    category: 'coffee',
    emoji: '🧋',
    lat: 43.7842,
    lng: -79.1870,
    address: 'UTSC Student Centre',
    description: 'Super quick bubble tea that hits the spot! Great energy boost after long lectures',
    busySchedule: generateBusySchedule([12, 13, 14, 15, 16], 'coffee'),
  },
  
  // Tim Hortons UTSC
  {
    id: 'timhortons-utsc',
    name: 'Tim Hortons UTSC',
    category: 'coffee',
    emoji: '☕',
    lat: 43.7838,
    lng: -79.1872,
    address: 'UTSC Campus',
    description: 'Campus coffee spot - can have long lineups but great coffee',
    busySchedule: generateBusySchedule([8, 9, 12, 13], 'coffee'),
  },
  
  // Starbucks UTSC
  {
    id: 'starbucks-utsc',
    name: 'Starbucks UTSC',
    category: 'coffee',
    emoji: '☕',
    lat: 43.7848,
    lng: -79.1878,
    address: 'UTSC Campus',
    description: 'Premium coffee on campus - popular but can have long lines',
    busySchedule: generateBusySchedule([8, 9, 10, 15], 'coffee'),
  },
  
  // Miller Lash House
  {
    id: 'miller-lash',
    name: 'Miller Lash House',
    category: 'nature',
    emoji: '🏛️',
    lat: 43.7837,
    lng: -79.1865,
    address: 'UTSC Campus',
    description: 'Picturesque heritage building, photographer\'s treat with beautiful architecture',
    busySchedule: generateBusySchedule([11, 12, 14, 15], 'nature'),
  },
  
  // ========== OFF-CAMPUS LOCATIONS ==========
  
  // Grocery Stores
  {
    id: 'walmart-1',
    name: 'Walmart Supercentre',
    category: 'grocery',
    emoji: '🛒',
    lat: 43.7850,
    lng: -79.1950,
    address: '4040 Lawrence Ave E, Scarborough',
    description: 'Large supermarket with groceries, clothing, and electronics',
    busySchedule: generateBusySchedule([11, 12, 17, 18], 'grocery'),
  },
  {
    id: 'metro-1',
    name: 'Metro',
    category: 'grocery',
    emoji: '🛒',
    lat: 43.7830,
    lng: -79.1850,
    address: '300 Borough Dr, Scarborough',
    description: 'Quality groceries and fresh produce',
    busySchedule: generateBusySchedule([10, 11, 16, 17], 'grocery'),
  },
  {
    id: 'nofrills-1',
    name: 'No Frills',
    category: 'grocery',
    emoji: '🛒',
    lat: 43.7860,
    lng: -79.1900,
    address: '1571 Sandhurst Cir, Scarborough',
    description: 'Discount grocery store with great prices',
    busySchedule: generateBusySchedule([12, 13, 18, 19], 'grocery'),
  },
  
  // Restaurants
  {
    id: 'mcdonalds-1',
    name: "McDonald's",
    category: 'restaurant',
    emoji: '🍔',
    lat: 43.7855,
    lng: -79.1945,
    address: '4040 Lawrence Ave E, Scarborough',
    description: 'Fast food restaurant',
    busySchedule: generateBusySchedule([12, 13, 18, 19], 'restaurant'),
  },
  {
    id: 'pizza-1',
    name: 'Pizza Nova',
    category: 'restaurant',
    emoji: '🍕',
    lat: 43.7855,
    lng: -79.1890,
    address: '1571 Sandhurst Cir, Scarborough',
    description: 'Italian pizza and pasta',
    busySchedule: generateBusySchedule([17, 18, 19, 20], 'restaurant'),
  },
  
  // Barber Shops
  {
    id: 'barber-1',
    name: 'Elite Cuts Barbershop',
    category: 'barber',
    emoji: '💇',
    lat: 43.7852,
    lng: -79.1935,
    address: '4040 Lawrence Ave E, Scarborough',
    description: 'Professional haircuts and grooming',
    busySchedule: generateBusySchedule([14, 15, 16, 17], 'barber'),
  },
  {
    id: 'barber-2',
    name: 'Fresh Fade Studio',
    category: 'barber',
    emoji: '💇',
    lat: 43.7835,
    lng: -79.1855,
    address: '300 Borough Dr, Scarborough',
    description: 'Modern cuts and beard trims',
    busySchedule: generateBusySchedule([13, 14, 15, 16], 'barber'),
  },
  
  // Pharmacies
  {
    id: 'shoppers-1',
    name: 'Shoppers Drug Mart',
    category: 'pharmacy',
    emoji: '💊',
    lat: 43.7852,
    lng: -79.1948,
    address: '4040 Lawrence Ave E, Scarborough',
    description: 'Pharmacy and health products',
    busySchedule: generateBusySchedule([12, 13, 17, 18], 'pharmacy'),
  },
  {
    id: 'rexall-1',
    name: 'Rexall',
    category: 'pharmacy',
    emoji: '💊',
    lat: 43.7836,
    lng: -79.1862,
    address: '300 Borough Dr, Scarborough',
    description: 'Prescriptions and wellness products',
    busySchedule: generateBusySchedule([11, 12, 16, 17], 'pharmacy'),
  },
  
  // Gyms
  {
    id: 'gym-1',
    name: 'GoodLife Fitness',
    category: 'gym',
    emoji: '💪',
    lat: 43.7854,
    lng: -79.1955,
    address: '1571 Sandhurst Cir, Scarborough',
    description: 'Full-service fitness center',
    busySchedule: generateBusySchedule([17, 18, 19, 7], 'gym'),
  },
];