import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { fetchPropertyById } from '../services/propertyService';

const PropertyDetailsPage = () => {
  const { id } = useParams(); // Get property ID from URL parameters
  const [property, setProperty] = useState(null); // State to hold property details
  const [loading, setLoading] = useState(true); // State to manage loading status

  useEffect(() => {
    if (!id) return; // If there is no ID, do nothing
    fetchPropertyById(id) // Fetch property details by ID
      .then((p) => setProperty(p)) // Set the property state with fetched data
      .catch((e) => console.error(e)) // Log any errors
      .finally(() => setLoading(false)); // End loading state
  }, [id]); // Dependency array includes `id`

  return (
    <>
      <Header />
      <div className="container" style={{ padding: '28px 24px' }}>
        {loading ? (
          <div>Loading...</div> // Show loading message while fetching
        ) : !property ? (
          <div>Property not found</div> // Show if the property is not found
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 24 }}>
            <div>
              <img 
              //todo fix image path
                src={property.image || property.thumbnail || '/assets/images/unnamed.jpg'} 
                alt={property.title} 
                style={{ width: '100%', borderRadius: 12 }} 
              />
              <h2 style={{ marginTop: 12 }}>{property.title}</h2>
              <p>{property.location}</p>
              <p>{property.description}</p>
            </div>

            <aside style={{ background: '#222', padding: 18, borderRadius: 12 }}>
              <div style={{ fontWeight: 700, color: '#FFD700', fontSize: 20 }}>
                ₹{property.price.toLocaleString()}
              </div>
              <div style={{ marginTop: 12 }}>
                <button className="btn btn-primary btn-block">Contact Agent</button>
              </div>
            </aside>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default PropertyDetailsPage;
