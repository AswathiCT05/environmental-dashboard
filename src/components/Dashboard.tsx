'use client';

import { useState, useEffect } from 'react';
import { useSensorData } from '@/hooks/useSensorData';
import { SensorData } from '@/types/sensor';
import SensorCard from './SensorCard';
import SensorChart from './SensorChart';

export default function Dashboard() {
  const { data, loading, error } = useSensorData();
  const [historicalData, setHistoricalData] = useState<SensorData[]>([]);

  // Update historical data when new data arrives
  useEffect(() => {
    if (data) {
      setHistoricalData(prev => {
        const newData = [...prev, data];
        // Keep only the last 20 data points to prevent memory issues
        return newData.slice(-20);
      });
    }
  }, [data]);

  if (loading && !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading sensor data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Data</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  const getAirQualityStatus = (aqi: number) => {
    if (aqi <= 50) return { status: 'Good', color: 'text-green-600' };
    if (aqi <= 100) return { status: 'Moderate', color: 'text-yellow-600' };
    if (aqi <= 150) return { status: 'Unhealthy for Sensitive Groups', color: 'text-orange-600' };
    if (aqi <= 200) return { status: 'Unhealthy', color: 'text-red-600' };
    return { status: 'Very Unhealthy', color: 'text-purple-600' };
  };

  const airQualityInfo = getAirQualityStatus(data.airQuality);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Environmental Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Real-time sensor monitoring system
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Last Updated</p>
              <p className="text-sm font-medium text-gray-900">
                {new Date(data.timestamp).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Sensor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <SensorCard
            title="Temperature"
            value={data.temperature}
            unit="°C"
            icon="🌡️"
            color="border-red-500"
            description="Current ambient temperature"
          />
          <SensorCard
            title="Humidity"
            value={data.humidity}
            unit="%"
            icon="💧"
            color="border-blue-500"
            description="Relative humidity level"
          />
          <SensorCard
            title="Air Quality"
            value={data.airQuality}
            unit="AQI"
            icon="🌬️"
            color="border-green-500"
            description={airQualityInfo.status}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <SensorChart
            data={historicalData}
            title="Temperature Trend"
            dataKey="temperature"
            color="#ef4444"
            unit="°C"
          />
          <SensorChart
            data={historicalData}
            title="Humidity Trend"
            dataKey="humidity"
            color="#3b82f6"
            unit="%"
          />
          <SensorChart
            data={historicalData}
            title="Air Quality Trend"
            dataKey="airQuality"
            color="#10b981"
            unit="AQI"
          />
        </div>

        {/* Status Indicator */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">System Status</h3>
              <p className="text-gray-600">Real-time data polling active</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-600">Live</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 