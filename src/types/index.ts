export type BusyStatus = 'quiet' | 'moderate' | 'busy';

export interface BusyPeriod {
  hour: number; // 0-23
  status: BusyStatus;
  estimatedPeople: number;
}

export interface Location {
  id: string;
  name: string;
  category: string;
  emoji: string;
  lat: number;
  lng: number;
  address: string;
  busySchedule: BusyPeriod[];
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  keywords: string[];
  color: string;
}

export interface ActivityChartData {
  hour: string;
  people: number;
  status: BusyStatus;
}

// NEW: Gemini API types
export interface GeminiClassificationRequest {
  query: string;
  categories: Category[];
}

export interface GeminiClassificationResponse {
  categoryId: string | null;
  confidence: number;
  reasoning?: string;
}