import React, { useState } from 'react';
import { Star, Bed, Users, Droplet } from 'lucide-react';
import { PROPERTYLISTINGSAMPLE } from '@/constants';
import { PropertyProps } from '@/interfaces';

// Pill Component
const Pill: React.FC<{ label: string; isActive: boolean; onClick: () => void }> = ({ label, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-medium transition whitespace-nowrap ${
        isActive 
          ? 'bg-blue-600 text-white' 
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
    >
      {label}
    </button>
  );
};

// Property Card Component
const PropertyCard: React.FC<{ property: PropertyProps }> = ({ property }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={property.image} 
          alt={property.name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
        />
        {property.discount && (
          <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold">
            {property.discount}% OFF
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-lg text-gray-900">{property.name}</h3>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{property.rating}</span>
          </div>
        </div>
        
        <p className="text-sm text-gray-600 mb-3">
          {property.address.city}, {property.address.country}
        </p>
        
        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
          <div className="flex items-center space-x-1">
            <Bed className="w-4 h-4" />
            <span>{property.offers.bed} beds</span>
          </div>
          <div className="flex items-center space-x-1">
            <Droplet className="w-4 h-4" />
            <span>{property.offers.shower} baths</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{property.offers.occupants}</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-3">
          {property.category.slice(0, 2).map((cat, idx) => (
            <span key={idx} className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded">
              {cat}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
          <div>
            <span className="text-2xl font-bold text-gray-900">${property.price}</span>
            <span className="text-sm text-gray-600"> /night</span>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

// Home Page Component
export default function Home() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  
  const filters = [
    "All",
    "Top Villa",
    "Self Checkin",
    "Pet Friendly",
    "Mountain View",
    "Beachfront",
    "City Center"
  ];

  const filteredProperties = activeFilter === "All" 
    ? PROPERTYLISTINGSAMPLE 
    : PROPERTYLISTINGSAMPLE.filter(property => 
        property.category.some(cat => cat.includes(activeFilter.replace("Top ", "")))
      );

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center h-96 flex items-center justify-center"
        style={{
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&h=900&fit=crop')"
        }}
      >
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Find your favorite place here!
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            The best prices for over 2 million properties worldwide.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center space-x-3 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <Pill
              key={filter}
              label={filter}
              isActive={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            />
          ))}
        </div>
      </section>

      {/* Listing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {filteredProperties.length} Properties Available
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProperties.map((property, idx) => (
            <PropertyCard key={idx} property={property} />
          ))}
        </div>
        
        {filteredProperties.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No properties found matching your filter.</p>
          </div>
        )}
      </section>
    </div>
  );
}