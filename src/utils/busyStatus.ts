import { Category, BusyPeriod, BusyStatus } from '@/types';

const GEMINI_API_KEY = 'AIzaSyDDQctactr5MkMnW2xvwmGm3qM9GgXRfeQ';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

export function getBusyStatusColor(status: BusyStatus): string {
  switch (status) {
    case 'quiet':
      return '#10B981'; // Green
    case 'moderate':
      return '#F59E0B'; // Yellow
    case 'busy':
      return '#EF4444'; // Red
    default:
      return '#9CA3AF'; // Default gray
  }
}

export function getBusyStatusText(status: BusyStatus): string {
  switch (status) {
    case 'quiet':
      return 'Quiet';
    case 'moderate':
      return 'Moderate';
    case 'busy':
      return 'Busy';
    default:
      return 'Unknown';
  }
}

export function getBusyStatusEmoji(status: BusyStatus): string {
  switch (status) {
    case 'quiet':
      return '😌';  // Relaxed face
    case 'moderate':
      return '🙂';  // Slightly smiling face
    case 'busy':
      return '😰';  // Anxious face with sweat
    default:
      return '❓';  // Question mark
  }
}

export function getCurrentBusyStatus(location: { busySchedule: BusyPeriod[] }): { status: BusyStatus; estimatedPeople: number } | null {
  if (!location?.busySchedule?.length) return null;
  
  const now = new Date();
  const currentHour = now.getHours();
  
  // Find the current hour in the busy schedule
  const currentPeriod = location.busySchedule.find(period => period.hour === currentHour);
  
  if (!currentPeriod) return null;
  
  return {
    status: currentPeriod.status,
    estimatedPeople: currentPeriod.estimatedPeople
  };
}

export async function classifyWithGemini(query: string, categories: Category[]): Promise<string | null> {
  const categoryList = categories.map(cat => 
    `- ${cat.name} (${cat.id}): ${cat.keywords.join(', ')}`
  ).join('\n');

  const prompt = `You are a location category classifier. Given a search query, determine which category it best fits into.

Available categories:
${categoryList}

Search query: "${query}"

Rules:
1. Return ONLY the category ID (e.g., "grocery", "restaurant", "library")
2. If the query clearly matches a category, return that category ID
3. If the query doesn't clearly match any category, return "null"
4. Be strict - only return a category if there's a clear match

Response (category ID only):`;

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.1,
          maxOutputTokens: 50,
        }
      })
    });

    if (!response.ok) {
      console.error('Gemini API error:', response.status);
      return null;
    }

    const data = await response.json();
    const result = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim().toLowerCase();
    
    // Validate the result is a valid category ID
    const validCategory = categories.find(cat => cat.id === result);
    return validCategory ? result : null;
    
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    return null;
  }
}