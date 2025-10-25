import React, { useEffect } from 'react';
import Header from '../components/layout/Header';

import PropertyList from '../components/property/PropertyList';
import { usePropertyContext } from '../contexts/PropertyContext';
import { fetchProperties } from '../services/PropertiesService';
import Footer from '../components/layout/Layout';

const HomePage = () => {
  const { properties, setProperties } = usePropertyContext(); // Access properties and setProperties from context

  useEffect(() => {
    // Fetch properties on component mount
    fetchProperties()
      .then(setProperties)
      .catch((e) => console.error(e)); // Log any errors
  }, [setProperties]);

  return (
    <>
      <Header />
      <main className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Find your next property</h1>
            <p className="hero-subtitle">Browse curated listings and modern real-estate insights.</p>
          </div>
        </div>
      </main>

      <div className="main-container" style={{ paddingTop: 20 }}>
        <div style={{ flex: 1 }}>
          <div className="content container">
            <h2 className="section-title">Recommended properties</h2>
            <PropertyList properties={properties} /> {/* Display the properties */}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default HomePage;
