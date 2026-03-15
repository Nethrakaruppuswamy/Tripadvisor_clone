import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, Share2, Heart, Flag, Info, Check, Clock, Phone, Globe, MessageSquare } from 'lucide-react';
import { places } from '../data/places';

export const PlaceDetail = () => {
  const { id } = useParams();
  const place = places.find(p => p.id === id);

  if (!place) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Place not found</h2>
          <Link to="/" className="text-[#34E0A1] hover:underline mt-4 block">Go back home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight mb-2">
              {place.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
              <div className="flex items-center">
                <div className="flex items-center bg-[#34E0A1] px-1.5 py-0.5 rounded text-black mr-2">
                  <Star size={14} fill="currentColor" className="mr-1" />
                  {place.rating}
                </div>
                <span className="text-gray-600 underline cursor-pointer">
                  {place.reviewsCount.toLocaleString()} reviews
                </span>
              </div>
              <div className="flex items-center text-gray-600">
                <MapPin size={16} className="mr-1" />
                <span className="underline cursor-pointer">{place.location}</span>
              </div>
              <span className="text-gray-400">|</span>
              <span className="text-gray-600">{place.category}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors border border-gray-200">
              <Share2 size={20} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors border border-gray-200">
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[400px] md:h-[500px] rounded-2xl overflow-hidden">
          <div className="md:col-span-2 h-full">
            <img 
              src={place.image} 
              alt={place.name} 
              className="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hidden md:grid grid-rows-2 gap-2 h-full">
            <img 
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80" 
              className="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer"
              referrerPolicy="no-referrer"
            />
            <img 
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" 
              className="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hidden md:block h-full relative">
            <img 
              src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80" 
              className="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer"
              referrerPolicy="no-referrer"
            />
            <button className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-lg shadow-lg font-bold text-sm hover:bg-gray-50">
              See all photos
            </button>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-bold mb-4">About</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {place.description} This world-renowned {place.type} offers an unparalleled experience in {place.location}. 
                Known for its exceptional service and attention to detail, it has consistently been rated as one of the 
                top {place.type}s in the region. Whether you're visiting for business or pleasure, you'll find everything 
                you need for a memorable stay.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <Clock size={20} className="text-gray-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Duration</h4>
                    <p className="text-sm text-gray-500">Recommended: 2-3 hours</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <Info size={20} className="text-gray-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Entry</h4>
                    <p className="text-sm text-gray-500">Booking recommended</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="border-t border-gray-100 pt-12">
              <h2 className="text-2xl font-bold mb-6">What people are saying</h2>
              <div className="space-y-8">
                {[1, 2].map(i => (
                  <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-[#34E0A1] rounded-full flex items-center justify-center font-bold">
                          {i === 1 ? 'JD' : 'AS'}
                        </div>
                        <div>
                          <h4 className="font-bold text-sm">{i === 1 ? 'John Doe' : 'Alice Smith'}</h4>
                          <p className="text-xs text-gray-500">Reviewed 2 days ago</p>
                        </div>
                      </div>
                      <div className="flex items-center bg-[#34E0A1] px-1.5 py-0.5 rounded text-black text-xs font-bold">
                        <Star size={10} fill="currentColor" className="mr-1" />
                        5.0
                      </div>
                    </div>
                    <h5 className="font-bold mb-2">"Absolutely incredible experience!"</h5>
                    <p className="text-gray-600 text-sm italic">
                      "I visited last week and was blown away by the quality. Everything from the service to the 
                      atmosphere was perfect. Highly recommend to anyone visiting {place.location}!"
                    </p>
                  </div>
                ))}
                <button className="w-full py-4 border-2 border-black rounded-full font-bold hover:bg-black hover:text-white transition-all">
                  Read all reviews
                </button>
              </div>
            </section>
          </div>

          {/* Sidebar / Booking */}
          <aside className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xl sticky top-24">
              <div className="mb-6">
                <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">Starting from</span>
                <div className="flex items-baseline space-x-1">
                  <span className="text-3xl font-black">{place.price.split(' ')[0]}</span>
                  <span className="text-gray-500 font-medium">{place.price.includes('/') ? '/ night' : ''}</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center space-x-3">
                  <Check className="text-green-500" size={20} />
                  <span className="text-sm font-medium">Free cancellation</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center space-x-3">
                  <Check className="text-green-500" size={20} />
                  <span className="text-sm font-medium">Best price guarantee</span>
                </div>
              </div>

              <button className="w-full bg-[#34E0A1] hover:bg-[#2bc98f] text-black font-black py-4 rounded-full shadow-lg transition-all mb-4">
                Check Availability
              </button>
              
              <div className="text-center">
                <p className="text-xs text-gray-400">No hidden fees • Instant confirmation</p>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100 space-y-4">
                <div className="flex items-center space-x-3 text-sm font-medium text-gray-600">
                  <Phone size={18} />
                  <span>+1 234 567 890</span>
                </div>
                <div className="flex items-center space-x-3 text-sm font-medium text-gray-600">
                  <Globe size={18} />
                  <span className="underline">Visit website</span>
                </div>
                <div className="flex items-center space-x-3 text-sm font-medium text-gray-600">
                  <MessageSquare size={18} />
                  <span className="underline">Contact {place.type}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
