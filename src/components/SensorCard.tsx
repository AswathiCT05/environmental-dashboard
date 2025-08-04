'use client';

import { ReactNode } from 'react';

interface SensorCardProps {
  title: string;
  value: number;
  unit: string;
  icon: ReactNode;
  color: string;
  description?: string;
}

export default function SensorCard({ 
  title, 
  value, 
  unit, 
  icon, 
  color, 
  description 
}: SensorCardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${color}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <div className="flex items-baseline mt-2">
            <span className="text-3xl font-bold text-gray-900">
              {value.toFixed(1)}
            </span>
            <span className="ml-2 text-lg text-gray-500">{unit}</span>
          </div>
          {description && (
            <p className="text-sm text-gray-500 mt-1">{description}</p>
          )}
        </div>
        <div className="text-3xl text-gray-400">
          {icon}
        </div>
      </div>
    </div>
  );
} 