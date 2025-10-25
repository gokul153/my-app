import React, { createContext, useContext, useState } from 'react';
//todo please refer with some one 
// Create the PropertyContext
const PropertyContext = createContext(undefined);

// PropertyProvider Component
export const PropertyProvider = ({ children }) => {
  const [properties, setProperties] = useState([]); // State to manage properties

  // Provide context to children components
  return (
    <PropertyContext.Provider value={{ properties, setProperties }}>
      {children}
    </PropertyContext.Provider>
  );
};

// Custom hook to use the PropertyContext
export const usePropertyContext = () => {
  const ctx = useContext(PropertyContext);
  if (!ctx) throw new Error('usePropertyContext must be used within PropertyProvider');
  return ctx;
};
