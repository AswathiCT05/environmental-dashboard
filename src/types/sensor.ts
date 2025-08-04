export interface SensorData {
  temperature: number;
  humidity: number;
  airQuality: number;
  timestamp: string;
}

export interface ChartDataPoint {
  x: string;
  y: number;
}

export interface ChartDataset {
  label: string;
  data: ChartDataPoint[];
  borderColor: string;
  backgroundColor: string;
  tension: number;
} 