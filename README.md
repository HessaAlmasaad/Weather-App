# Weather App

A responsive weather web application built with React (Vite + TypeScript) that displays current weather, a 5-day forecast, and supports geolocation detection.

##  Live Demo

**Deployed on Vercel:** [https://weather-app-hessa.vercel.app](https://weather-app-hessa.vercel.app)

##  Features

- **City Search** - Find weather for any city worldwide
- **Use My Location** - Automatic weather detection using Geolocation API
- **5-Day Forecast** - Daily min/max temperatures with weather icons
- **Unit Toggle** - Switch between Celsius and Fahrenheit
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **Real-time Data** - Live weather updates from Open-Meteo API

##  Built With

- **Framework**: React 18 with TypeScript & Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **APIs**: Open-Meteo & BigDataCloud (reverse geocoding)
- **Deployment**: Vercel

## API Integration

### **Open-Meteo Public API**
- **Geocoding**: City search and coordinates lookup
- **Weather Data**: Current conditions and 5-day forecasts
- **Weather Codes**: Comprehensive condition mapping (0-99 codes)

### **BigDataCloud API**
- **Reverse Geocoding**: Fallback for location-based city detection

*All APIs are public *

##  Quick Start

```bash
# Clone the repository
git clone https://github.com/HessaAlmasaad/weather-app.git

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build