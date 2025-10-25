import { useEffect, useState } from 'react';
import { fetchProperties } from '../services/propertyService';

// Custom hook to fetch properties
export default function useProperties() {
  const [properties, setProperties] = useState([]); // State to hold properties
  const [loading, setLoading] = useState(false); // State to manage loading status
  const [error, setError] = useState(null); // State to manage error messages

  useEffect(() => {
    setLoading(true); // Set loading to true before fetching
    fetchProperties()
      .then((data) => setProperties(data)) // Set properties on successful fetch
      .catch((err) => setError(String(err))) // Set error if fetching fails
      .finally(() => setLoading(false)); // Reset loading state
  }, []); // Dependency array is empty to run effect once on mount

  // Return properties, setProperties, loading status, and any error
  return { properties, setProperties, loading, error };
}
