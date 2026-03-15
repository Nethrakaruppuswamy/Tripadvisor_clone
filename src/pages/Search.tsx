import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, SlidersHorizontal, ChevronDown, MapPin } from 'lucide-react';
import { places } from '../data/places';
import { PlaceCard } from '../components/PlaceCard';
import { PlaceType } from '../types';

export const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';
  const typeFilter = searchParams.get('type') as PlaceType | null;

  const filteredPlaces = places.filter(place => {
    const matchesQuery = query === '' || 
      place.name.toLowerCase().includes(query) || 
      place.location.toLowerCase().includes(query) ||
      place.description.toLowerCase().includes(query);
    
    const matchesType = !typeFilter || place.type === typeFilter;
    
    return matchesQuery && matchesType;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">
            {query ? `Results for "${query}"` : typeFilter ? `${typeFilter.charAt(0).toUpperCase() + typeFilter.slice(1)}s` : 'All Places'}
          </h1>
          <p className="text-gray-500 mt-1 font-medium">
            {filteredPlaces.length} {filteredPlaces.length === 1 ? 'place' : 'places'} found
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 space-y-8">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg">Filters</h3>
                <SlidersHorizontal size={18} className="text-gray-400" />
              </div>

              <div className="space-y-6">
                {/* Type Filter */}
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-3">Type</h4>
                  <div className="space-y-2">
                    {['hotel', 'restaurant', 'attraction'].map(type => (
                      <Link
                        key={type}
                        to={`/search?type=${type}${query ? `&q=${query}` : ''}`}
                        className={`block px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                          typeFilter === type ? 'bg-[#34E0A1] text-black' : 'hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}s
                      </Link>
                    ))}
                    {typeFilter && (
                      <Link
                        to={`/search${query ? `?q=${query}` : ''}`}
                        className="block px-3 py-2 text-xs font-bold text-red-500 hover:underline"
                      >
                        Clear type filter
                      </Link>
                    )}
                  </div>
                </div>

                {/* Rating Filter */}
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-3">Rating</h4>
                  <div className="space-y-2">
                    {[4, 3, 2].map(rating => (
                      <label key={rating} className="flex items-center space-x-2 cursor-pointer group">
                        <input type="checkbox" className="rounded border-gray-300 text-[#34E0A1] focus:ring-[#34E0A1]" />
                        <span className="text-sm font-medium text-gray-700 group-hover:text-black">{rating}+ Stars</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-3">Price</h4>
                  <div className="space-y-2">
                    {['$', '$$', '$$$'].map(price => (
                      <label key={price} className="flex items-center space-x-2 cursor-pointer group">
                        <input type="checkbox" className="rounded border-gray-300 text-[#34E0A1] focus:ring-[#34E0A1]" />
                        <span className="text-sm font-medium text-gray-700 group-hover:text-black">{price}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Map Preview Placeholder */}
            <div className="bg-gray-200 rounded-2xl h-48 flex items-center justify-center relative overflow-hidden group cursor-pointer border border-gray-300">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=400&q=80" 
                alt="Map" 
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
              <div className="relative z-10 bg-white px-4 py-2 rounded-full shadow-lg font-bold text-sm flex items-center space-x-2">
                <MapPin size={16} className="text-[#34E0A1]" />
                <span>View on Map</span>
              </div>
            </div>
          </aside>

          {/* Results Grid */}
          <div className="flex-1">
            {filteredPlaces.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredPlaces.map(place => (
                  <PlaceCard key={place.id} place={place} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center border border-gray-200 shadow-sm">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter size={32} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">No results found</h3>
                <p className="text-gray-500 mt-2">Try adjusting your filters or search query.</p>
                <Link to="/search" className="mt-6 inline-block bg-black text-white px-6 py-2 rounded-full font-bold hover:bg-gray-800 transition-colors">
                  Clear all filters
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
