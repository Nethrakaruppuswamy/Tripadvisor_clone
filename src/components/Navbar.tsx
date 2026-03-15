import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, Menu, X, MapPin } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#34E0A1] rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-xl">O</span>
            </div>
            <span className="text-2xl font-black tracking-tighter text-black hidden sm:block">
              Tripadvisor
            </span>
          </Link>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <input
                type="text"
                placeholder="Where to?"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#34E0A1] focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </form>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/search?type=hotel" className="text-sm font-semibold hover:text-[#34E0A1] transition-colors">Hotels</Link>
            <Link to="/search?type=restaurant" className="text-sm font-semibold hover:text-[#34E0A1] transition-colors">Restaurants</Link>
            <Link to="/search?type=attraction" className="text-sm font-semibold hover:text-[#34E0A1] transition-colors">Attractions</Link>
            <Link to="/login" className="flex items-center space-x-1 bg-black text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-gray-800 transition-colors">
              <User size={16} />
              <span>Sign in</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-black focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 py-4 px-4 space-y-4">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Where to?"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </form>
          <div className="flex flex-col space-y-3">
            <Link to="/search?type=hotel" className="text-lg font-semibold">Hotels</Link>
            <Link to="/search?type=restaurant" className="text-lg font-semibold">Restaurants</Link>
            <Link to="/search?type=attraction" className="text-lg font-semibold">Attractions</Link>
            <Link to="/login" className="flex items-center space-x-2 bg-black text-white px-4 py-3 rounded-full font-bold justify-center">
              <User size={18} />
              <span>Sign in</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
