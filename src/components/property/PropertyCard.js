import React from 'react';
import { useNavigate } from 'react-router-dom';

// Mock data for properties (Sample)
const mockProperty = {
  id: 1,
  title: "Beautiful Apartment in City Center",
  location: "New York, NY",
  beds: 2,
  baths: 2,
  price: 550000,
  thumbnail: '', // Can add a URL or leave empty to use the placeholder
  image: '/assets/images/unnames.jpg' // Backup or placeholder image
};

const PropertyCard = ({ property = mockProperty }) => {
  const navigate = useNavigate();

  return (
    <article className="property-card" onClick={() => navigate(`/property/${property.id}`)}>
      <img 
        className="property-img" 
        src={property.thumbnail || property.image || '/assets/images/unnames.jpg'} 
        alt={property.title} 
      />
      <div className="property-details">
        <div>
          <div className="property-title">{property.title}</div>
          <div className="property-location">{property.location}</div>
        </div>
        <div className="property-meta">
          <div>{property.beds ?? '—'} Beds</div>
          <div>{property.baths ?? '—'} Baths</div>
        </div>
        <div className="property-price">₹{property.price?.toLocaleString()}</div>
      </div>
    </article>
  );
};

export default PropertyCard;
