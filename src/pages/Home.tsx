import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Hotel, Utensils, Map, Camera, Compass } from 'lucide-react';
import { places } from '../data/places';
import { PlaceCard } from '../components/PlaceCard';

export const Home = () => {
  const featuredHotels = places.filter(p => p.type === 'hotel').slice(0, 4);
  const featuredRestaurants = places.filter(p => p.type === 'restaurant').slice(0, 4);
  const featuredAttractions = places.filter(p => p.type === 'attraction').slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-125 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80" 
            alt="Travel Hero"
            className="w-full h-full object-cover brightness-75"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 max-w-4xl w-full px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight drop-shadow-lg">
            Where to?
          </h1>
          
          <div className="bg-white p-2 rounded-full shadow-2xl flex items-center max-w-2xl mx-auto">
            <div className="flex-1 flex items-center px-4">
              <Search className="text-gray-400 mr-2" />
              <input 
                type="text" 
                placeholder="Places to go, things to do, hotels..." 
                className="w-full py-3 focus:outline-none text-gray-800 font-medium"
              />
            </div>
            <button className="bg-trip-green hover:bg-[#2bc98f] text-black font-bold px-8 py-3 rounded-full transition-all">
              Search
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link to="/search?type=hotel" className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white px-6 py-3 rounded-full flex items-center space-x-2 transition-all border border-white/30">
              <Hotel size={20} />
              <span className="font-bold">Hotels</span>
            </Link>
            <Link to="/search?type=restaurant" className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white px-6 py-3 rounded-full flex items-center space-x-2 transition-all border border-white/30">
              <Utensils size={20} />
              <span className="font-bold">Restaurants</span>
            </Link>
            <Link to="/search?type=attraction" className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white px-6 py-3 rounded-full flex items-center space-x-2 transition-all border border-white/30">
              <Camera size={20} />
              <span className="font-bold">Things to Do</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        
        {/* Hotels Section */}
        <section>
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">Stay somewhere great</h2>
              <p className="text-gray-500 mt-2 font-medium">Top-rated hotels for your next trip</p>
            </div>
            <Link to="/search?type=hotel" className="text-trip-green font-bold hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredHotels.map(place => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        </section>

        {/* Restaurants Section */}
        <section>
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">Eat like a local</h2>
              <p className="text-gray-500 mt-2 font-medium">The best restaurants in town</p>
            </div>
            <Link to="/search?type=restaurant" className="text-trip-green font-bold hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredRestaurants.map(place => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        </section>

        {/* Attractions Section */}
        <section>
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">Unforgettable experiences</h2>
              <p className="text-gray-500 mt-2 font-medium">Must-see attractions and tours</p>
            </div>
            <Link to="/search?type=attraction" className="text-trip-green font-bold hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredAttractions.map(place => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        </section>

        {/* Banner Section */}
        <section className="bg-[#FAF1ED] rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 space-y-6">
            <div className="inline-block bg-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest text-orange-600">
              Traveler's Choice
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
              Best of the Best <br /> 2024 Winners
            </h2>
            <p className="text-lg text-gray-600 font-medium max-w-md">
              Check out the top-rated destinations, hotels, and restaurants as voted by millions of travelers.
            </p>
            <button className="bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-all">
              See the winners
            </button>
          </div>
          <div className="flex-1">
            <img 
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80" 
              alt="Awards"
              className="rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-100 py-16 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="font-bold text-gray-900 mb-4">About Tripadvisor</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="#" className="hover:underline">About Us</Link></li>
                <li><Link to="#" className="hover:underline">Press</Link></li>
                <li><Link to="#" className="hover:underline">Resources and Policies</Link></li>
                <li><Link to="#" className="hover:underline">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Explore</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="#" className="hover:underline">Write a review</Link></li>
                <li><Link to="#" className="hover:underline">Add a Place</Link></li>
                <li><Link to="#" className="hover:underline">Join</Link></li>
                <li><Link to="#" className="hover:underline">Travelers' Choice</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Do Business With Us</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="#" className="hover:underline">Owners</Link></li>
                <li><Link to="#" className="hover:underline">Business Advantage</Link></li>
                <li><Link to="#" className="hover:underline">Sponsored Placements</Link></li>
                <li><Link to="#" className="hover:underline">Access our Content API</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Get the app</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="#" className="hover:underline">iPhone App</Link></li>
                <li><Link to="#" className="hover:underline">Android App</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-trip-green rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-xs">O</span>
              </div>
              <span className="text-xs text-gray-500">© 2024 Tripadvisor LLC All rights reserved.</span>
            </div>
            <div className="flex space-x-6 text-xs font-bold text-gray-900">
              <Link to="#" className="hover:underline">Privacy Policy</Link>
              <Link to="#" className="hover:underline">Terms of Use</Link>
              <Link to="#" className="hover:underline">Site Map</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
