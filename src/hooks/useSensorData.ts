'use client';

import { useState, useEffect } from 'react';
import { SensorData } from '@/types/sensor';

export function useSensorData() {
  const [data, setData] = useState<SensorData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/sensor');
      
      if (!response.ok) {
        throw new Error('Failed to fetch sensor data');
      }
      
      const sensorData: SensorData = await response.json();
      setData(sensorData);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchData();

    // Set up polling every 5 seconds
    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, []);

  return { data, loading, error, refetch: fetchData };
} 