import React from 'react';
import PropertyCard from './PropertyCard';

// Mock data for properties (Sample)
const mockProperties = [
  {
    id: 1,
    title: "Beautiful Apartment in City Center",
    location: "New York, NY",
    beds: 2,
    baths: 2,
    price: 550000,
    thumbnail: '', // Add a URL or leave empty for the placeholder
    image: '/assets/images/placeholder.png' // Backup or placeholder image
  },
  {
    id: 2,
    title: "Cozy Cottage with Garden",
    location: "Austin, TX",
    beds: 3,
    baths: 2,
    price: 350000,
    thumbnail: '',
    image: '/assets/images/placeholder.png'
  },
  {
    id: 3,
    title: "Modern Condo with Views",
    location: "San Francisco, CA",
    beds: 1,
    baths: 1,
    price: 800000,
    thumbnail: '',
    image: '/assets/images/placeholder.png'
  }
];

const PropertyList = ({ properties = mockProperties }) => {
  if (!properties.length) return <div>No properties found.</div>;

  return (
    <div className="properties-grid">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
};

export default PropertyList;
