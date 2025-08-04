# Environmental Dashboard

A real-time environmental sensor monitoring dashboard built with Next.js 14, featuring temperature, humidity, and air quality data visualization.

## Features

- 🌡️ **Real-time Temperature Monitoring** - Live temperature readings with trend charts
- 💧 **Humidity Tracking** - Relative humidity levels with visual indicators
- 🌬️ **Air Quality Index** - AQI monitoring with status indicators
- 📊 **Interactive Charts** - Line charts using Chart.js for data visualization
- ⚡ **Auto-refresh** - Data updates every 5 seconds via client-side polling
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI** - Beautiful interface built with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Charts**: Chart.js with react-chartjs-2
- **Language**: TypeScript
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd environmental-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── api/sensor/route.ts    # Mock API endpoint
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main page
├── components/
│   ├── Dashboard.tsx          # Main dashboard component
│   ├── SensorCard.tsx         # Individual sensor card
│   └── SensorChart.tsx        # Chart component
├── hooks/
│   └── useSensorData.ts       # Custom hook for data fetching
└── types/
    └── sensor.ts              # TypeScript interfaces
```

## API Endpoint

The application includes a mock API endpoint at `/api/sensor` that returns realistic environmental data:

```json
{
  "temperature": 22.5,
  "humidity": 65,
  "airQuality": 45,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Deployment

### Deploy to Vercel

1. Push your code to a GitHub repository
2. Connect your repository to Vercel
3. Deploy with the following settings:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`

### Environment Variables

No environment variables are required for this demo application.

## Customization

### Adding Real Sensor Data

To connect real sensors, replace the mock API in `/api/sensor/route.ts` with actual sensor endpoints:

```typescript
export async function GET() {
  // Replace with actual sensor API calls
  const response = await fetch('your-sensor-api-endpoint');
  const data = await response.json();
  
  return NextResponse.json({
    temperature: data.temp,
    humidity: data.humidity,
    airQuality: data.aqi,
    timestamp: new Date().toISOString(),
  });
}
```

### Modifying Update Frequency

Change the polling interval in `src/hooks/useSensorData.ts`:

```typescript
// Change from 5000ms to your desired interval
const interval = setInterval(fetchData, 5000);
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or issues, please open an issue on GitHub.
