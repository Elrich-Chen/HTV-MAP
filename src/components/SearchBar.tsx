'use client';

import { Search, X } from 'lucide-react';
import { useState } from 'react';
import { categories } from '@/data/categories';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  selectedCategory: string | null;
  onCategorySelect: (categoryId: string | null) => void;
}

export default function SearchBar({ 
  onSearch, 
  placeholder = "Search for places (e.g., Walmart, library, coffee)...",
  selectedCategory,
  onCategorySelect
}: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleCategoryClick = (categoryId: string) => {
    // Toggle: if already selected, deselect it
    if (selectedCategory === categoryId) {
      onCategorySelect(null);
      setQuery('');
    } else {
      onCategorySelect(categoryId);
      const category = categories.find(cat => cat.id === categoryId);
      if (category) {
        setQuery(category.name);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative">
        <label htmlFor="search-input" className="sr-only">
          Search for locations
        </label>
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search 
            className="h-6 w-6 text-gray-400" 
            aria-hidden="true"
          />
        </div>
        <input
          id="search-input"
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder={placeholder}
          className="block w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-primary focus:border-primary transition-all duration-200 shadow-sm hover:shadow-md"
          aria-label="Search for places like library, restaurants, or coffee shops"
          aria-describedby="search-description"
          data-voice-enabled="true"
          data-voice-hint="Say the name of a place or category you're looking for"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              onCategorySelect(null);
            }}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
            aria-label="Clear search"
          >
            <X className="h-5 w-5" />
          </button>
        )}
        <span id="search-description" className="sr-only">
          Enter a place name or category to find nearby locations.
        </span>
      </div>
      
      {/* Category Pills */}
      <div className="mt-3 flex flex-wrap gap-2" role="list" aria-label="Category filters">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => handleCategoryClick(category.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
              selectedCategory === category.id
                ? 'bg-primary text-white shadow-md scale-105'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
            aria-label={`Filter by ${category.name}`}
            aria-pressed={selectedCategory === category.id}
          >
            <span className="mr-2">{category.emoji}</span>
            {category.name}
          </button>
        ))}
      </div>
    </form>
  );
}