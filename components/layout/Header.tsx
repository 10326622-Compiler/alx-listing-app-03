import React, { useState } from 'react';
import { Search, User, Menu } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const accommodationTypes = ["Rooms", "Mansion", "Countryside", "Villa", "Apartment", "Cabin"];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Search */}
          <div className="flex items-center space-x-8">
            <div className="text-2xl font-bold text-blue-600">PropertyHub</div>
            
            <div className="hidden md:flex items-center space-x-2 bg-gray-100 rounded-full px-4 py-2">
              <Search className="w-4 h-4 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search locations..." 
                className="bg-transparent border-none outline-none w-64 text-sm"
              />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center space-x-6">
            {accommodationTypes.map((type) => (
              <button key={type} className="text-sm text-gray-700 hover:text-blue-600 transition">
                {type}
              </button>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            <button className="hidden sm:block text-sm text-gray-700 hover:text-blue-600">
              Sign In
            </button>
            <button className="hidden sm:flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              <User className="w-4 h-4" />
              <span className="text-sm">Sign Up</span>
            </button>
            <button 
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3">
              {accommodationTypes.map((type) => (
                <button key={type} className="text-left text-sm text-gray-700 hover:text-blue-600">
                  {type}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;