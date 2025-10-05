'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import SearchBar from '@/components/SearchBar';
import LocationCard from '@/components/LocationCard';
import LiveClock from '@/components/LiveClock';
import { locations } from '@/data/locations';
import { categories, findCategoryByKeyword } from '@/data/categories';
import { classifyWithGemini } from '@/utils/gemini';
import { Location } from '@/types';
import { Info } from 'lucide-react';
import { getCurrentBusyStatus, getBusyStatusColor } from '@/utils/busyStatus';

// Dynamically import Map to avoid SSR issues with Leaflet
const Map = dynamic(() => import('@/components/Map'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-xl">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-primary mx-auto mb-4"></div>
        <p className="text-gray-600 font-medium">Loading map...</p>
      </div>
    </div>
  ),
});

export default function Home() {
  const [filteredLocations, setFilteredLocations] = useState<Location[]>(locations);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showInfo, setShowInfo] = useState(true);
  const [isClassifying, setIsClassifying] = useState(false);

  useEffect(() => {
    // Show all locations on initial load
    setFilteredLocations(locations);
  }, []);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    setIsClassifying(true);
    const lowerQuery = query.toLowerCase();

    // First, try local keyword matching
    let matchedCategory = findCategoryByKeyword(query);

    // If no local match, try Gemini AI
    if (!matchedCategory) {
      try {
        const geminiCategoryId = await classifyWithGemini(query, categories);
        if (geminiCategoryId) {
          matchedCategory = categories.find(cat => cat.id === geminiCategoryId);
        }
      } catch (error) {
        console.error('Gemini classification error:', error);
      }
    }

    setIsClassifying(false);

    let results: Location[] = [];

    if (matchedCategory) {
      // Filter by category
      setSelectedCategory(matchedCategory.id);
      results = locations.filter(loc => loc.category === matchedCategory.id);
    } else {
      // Search by location name
      setSelectedCategory(null);
      results = locations.filter(loc => 
        loc.name.toLowerCase().includes(lowerQuery) ||
        loc.category.toLowerCase().includes(lowerQuery) ||
        loc.address.toLowerCase().includes(lowerQuery) ||
        loc.description?.toLowerCase().includes(lowerQuery)
      );
    }

    setFilteredLocations(results.length > 0 ? results : locations);
  };

  const handleCategorySelect = (categoryId: string | null) => {
    setSelectedCategory(categoryId);
    
    if (categoryId) {
      const category = categories.find(cat => cat.id === categoryId);
      if (category) {
        const results = locations.filter(loc => loc.category === categoryId);
        setFilteredLocations(results);
        setSearchQuery(category.name);
      }
    } else {
      // Deselected - show all
      setFilteredLocations(locations);
      setSearchQuery('');
    }
  };

  const handleLocationClick = (location: Location) => {
    setSelectedLocation(location);
  };

  const handleCloseCard = () => {
    setSelectedLocation(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <span className="text-4xl">📍</span>
                UTSC Location Finder
              </h1>
              <p className="text-base text-gray-600 mt-1">
                Find nearby places at UTSC with real-time busy status
              </p>
            </div>
            <button
              onClick={() => setShowInfo(!showInfo)}
              className="p-3 hover:bg-gray-100 rounded-lg transition-colors duration-200 focus:ring-2 focus:ring-primary"
              aria-label="Toggle information"
            >
              <Info className="w-6 h-6 text-primary" />
            </button>
          </div>
        </div>
      </header>

      {/* Info Banner */}
      {showInfo && (
        <div className="bg-blue-100 border-b-2 border-blue-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">💡</span>
              <div className="flex-1">
                <p className="text-base text-blue-900 font-medium mb-2">
                  <strong>How to use:</strong>
                </p>
                <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                  <li>Search for a place (e.g., "library") or click a category pill</li>
                  <li>Hover over map markers to see quick info</li>
                  <li>Click "More Details" to see full activity charts</li>
                  <li>Click category pills again to deselect and show all locations</li>
                </ol>
                <p className="text-sm text-blue-700 mt-2">
                  🤖 <strong>AI-Powered:</strong> Uses Gemini AI to classify searches into categories
                </p>
              </div>
              <button
                onClick={() => setShowInfo(false)}
                className="text-blue-600 hover:text-blue-800 font-bold text-xl"
                aria-label="Close information"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Search and Results */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-200">
              <SearchBar 
                onSearch={handleSearch}
                selectedCategory={selectedCategory}
                onCategorySelect={handleCategorySelect}
              />
              {isClassifying && (
                <p className="mt-3 text-sm text-gray-600 italic animate-pulse">
                  🤖 AI is classifying your search...
                </p>
              )}
            </div>

            {/* Results Summary */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                {searchQuery ? `Results for "${searchQuery}"` : 'All UTSC Locations'}
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                Found <strong>{filteredLocations.length}</strong> location{filteredLocations.length !== 1 ? 's' : ''}
              </p>

              {/* Location List */}
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {filteredLocations.map((location) => {
                  const currentStatus = getCurrentBusyStatus(location) || { 
                    status: 'moderate' as const, 
                    estimatedPeople: 0 
                  };
                  return (
                    <button
                      key={location.id}
                      onClick={() => handleLocationClick(location)}
                      className="w-full text-left p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors duration-200 border-2 border-gray-200 hover:border-primary focus:ring-2 focus:ring-primary"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-3xl" aria-hidden="true">{location.emoji}</span>
                        <div className="flex-1">
                          <p className="font-bold text-gray-900">{location.name}</p>
                          <p className="text-sm text-gray-600 capitalize">{location.category}</p>
                        </div>
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: getBusyStatusColor(currentStatus.status) }}
                          aria-label={currentStatus.status}
                        ></div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column - Map */}
          <div className="lg:col-span-2 space-y-4">
            {/* Live Clock */}
            <div className="flex justify-center">
              <LiveClock />
            </div>
            
            {/* Map */}
            <div className="h-[600px] lg:h-[calc(100vh-280px)]">
              <Map 
                locations={filteredLocations}
                onLocationClick={handleLocationClick}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Location Detail Card */}
      {selectedLocation && (
        <LocationCard 
          location={selectedLocation}
          onClose={handleCloseCard}
        />
      )}
    </main>
  );
}