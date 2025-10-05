import { Category } from '@/types';

// Use environment variables in production
const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || 'AIzaSyD1deaVQuj2ws5dL6bA5cJfOIttqtNrbA4';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

export async function classifyWithGemini(query: string, categories: Category[]): Promise<string | null> {
  if (!query.trim()) return null;
  
  console.log('Classifying query with Gemini:', query);
  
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
    console.log('Sending request to Gemini API...');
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

    const responseData = await response.json();
    console.log('Gemini API response:', responseData);

    if (!response.ok) {
      console.error('Gemini API error:', {
        status: response.status,
        statusText: response.statusText,
        error: responseData
      });
      return null;
    }

    // Extract the response text
    const responseText = responseData.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    console.log('Extracted response text:', responseText);

    if (!responseText || responseText.toLowerCase() === 'null') {
      return null;
    }
    const result = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim().toLowerCase();
    
    // Validate the result is a valid category ID
    // Check if the response matches any of our category IDs
    const matchedCategory = categories.find(cat => 
      cat.id.toLowerCase() === result.toLowerCase()
    );

    if (matchedCategory) {
      console.log('Matched category:', matchedCategory.id);
      return matchedCategory.id;
    }

    console.log('Response did not match any category:', result);
    return null;
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    return null;
  }
}