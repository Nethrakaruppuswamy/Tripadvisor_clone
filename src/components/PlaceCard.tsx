import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Heart } from 'lucide-react';
import { Place } from '../types';

interface PlaceCardProps {
  place: Place;
}

export const PlaceCard: React.FC<PlaceCardProps> = ({ place }) => {
  return (
    <Link 
      to={`/place/${place.id}`}
      className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={place.image} 
          alt={place.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
          <Heart size={18} className="text-gray-600 hover:text-red-500 transition-colors" />
        </button>
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">
          {place.type}
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#34E0A1] transition-colors line-clamp-1">
          {place.name}
        </h3>
        
        <div className="flex items-center mt-1 text-gray-500 text-sm">
          <MapPin size={14} className="mr-1" />
          <span>{place.location}</span>
        </div>

        <div className="flex items-center mt-3 space-x-1">
          <div className="flex items-center bg-[#34E0A1] px-1.5 py-0.5 rounded text-black text-xs font-bold">
            <Star size={12} fill="currentColor" className="mr-1" />
            {place.rating}
          </div>
          <span className="text-xs text-gray-500 font-medium">
            ({place.reviewsCount.toLocaleString()} reviews)
          </span>
        </div>

        <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-100">
          <span className="text-sm font-medium text-gray-500">{place.category}</span>
          <span className="text-base font-bold text-gray-900">{place.price}</span>
        </div>
      </div>
    </Link>
  );
};
