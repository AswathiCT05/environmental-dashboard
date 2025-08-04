import { NextResponse } from 'next/server';

interface SensorData {
  temperature: number;
  humidity: number;
  airQuality: number;
  timestamp: string;
}

function generateRandomSensorData(): SensorData {
  // Generate realistic sensor data
  const temperature = Math.round((Math.random() * 15 + 15) * 10) / 10; // 15-30°C
  const humidity = Math.round(Math.random() * 40 + 40); // 40-80%
  const airQuality = Math.round(Math.random() * 200 + 50); // 50-250 AQI
  
  return {
    temperature,
    humidity,
    airQuality,
    timestamp: new Date().toISOString(),
  };
}

export async function GET() {
  const sensorData = generateRandomSensorData();
  
  // Simulate some network delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return NextResponse.json(sensorData);
} 