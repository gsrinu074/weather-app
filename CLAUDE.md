# CLAUDE.md

## Project Overview

This project is a responsive **React Weather App** called **WeatherNow**.

The goal is to build a clean, modern weather dashboard for both **desktop and mobile** using the selected blue-gradient UI design as the visual reference.

The app should allow users to search for a city, view current weather, hourly weather, a 7-day forecast, switch temperature units, and save favorite cities.

---

## Tech Stack

- **React**
- **Vite**
- **JavaScript / JSX**
- **Tailwind CSS**
- **HeroUI**
- **Lucide React** for general UI icons
- **Axios** for API requests
- **Open-Meteo** for weather and location data
- **localStorage** for saved cities

Avoid adding new libraries unless they are clearly needed.

---

## Main Features

### Header
- WeatherNow logo and title
- Celsius / Fahrenheit toggle
- Menu button
- Responsive layout

### Search
- Search for a city
- Location icon/button for current location
- Show useful loading and error states

### Current Weather
Display:
- City and region
- Current temperature
- Weather condition
- Feels-like temperature
- Weather icon
- Humidity
- Wind speed
- Visibility

The main current-weather section should use a large weather/location background image with a readable overlay.

### Hourly Forecast
Display hourly cards containing:
- Time
- Weather icon
- Temperature

On mobile, this section should scroll horizontally when needed.

### 7-Day Forecast
Each row should display:
- Day
- Weather icon
- Weather condition when useful
- High temperature
- Low temperature

### Saved Cities
Users should be able to save commonly used cities.

Store saved cities in `localStorage`.

Example:
- Vancouver
- Toronto
- New York
- Hyderabad

### Temperature Units
Allow switching between:
- °C
- °F

The selected unit should update all displayed temperatures.

---

## Design Direction

Follow the provided reference design.

### Visual Style
- Blue gradient background
- Glass-like / translucent cards
- Rounded corners
- White text on primary weather sections
- Soft borders
- Subtle shadows
- Clear spacing
- Modern, minimal interface

Do not overuse HeroUI defaults if they conflict with the reference design.

Use:
- **Tailwind CSS** for layout, responsiveness, gradients, spacing, sizing, and custom styling.
- **HeroUI** for interactive components such as inputs, buttons, switches, dropdowns, modals, and tooltips.
- **Lucide React** for search, location, humidity, wind, visibility, menu, favorite, and settings icons.

Keep the icon style consistent throughout the app.

---

## Responsive Design

The application must work well on both desktop and mobile.

### Desktop
- Centered dashboard layout
- Large current-weather card
- Hourly forecast displayed horizontally
- 7-day forecast displayed as a list/table
- Saved cities displayed as pills/cards

### Mobile
- Single-column layout
- Smaller header
- Full-width search
- Current-weather card stacked vertically
- Weather details remain easy to scan
- Hourly forecast horizontally scrollable
- 7-day forecast full width
- Saved cities horizontally scrollable if needed

Use Tailwind responsive breakpoints instead of maintaining separate desktop and mobile components unless necessary.

---

## Suggested Project Structure

```text
src/
├── components/
│   ├── Header.jsx
│   ├── SearchBar.jsx
│   ├── CurrentWeather.jsx
│   ├── WeatherDetails.jsx
│   ├── HourlyForecast.jsx
│   ├── HourlyCard.jsx
│   ├── DailyForecast.jsx
│   ├── DailyWeatherRow.jsx
│   ├── SavedCities.jsx
│   └── UnitToggle.jsx
│
├── pages/
│   └── HomePage.jsx
│
├── services/
│   └── weatherApi.js
│
├── utils/
│   └── weatherUtils.js
│
├── App.jsx
├── main.jsx
└── index.css
```

Keep components focused and reusable.

---

## Development Plan

Build the application in phases.

### Phase 1 — Static UI
Build the page using mock weather data.

Do not connect the weather API yet.

Recommended order:

1. Header
2. Search bar
3. Current weather card
4. Weather detail metrics
5. Hourly forecast
6. 7-day forecast
7. Saved cities
8. Responsive mobile layout

Example mock data:

```js
const weather = {
  city: "Vancouver",
  region: "BC",
  temperature: 22,
  feelsLike: 23,
  condition: "Clear Skies",
  humidity: 62,
  wind: 12,
  visibility: 20,
};
```

### Phase 2 — Weather API

After the static design is complete:

1. Search city
2. Convert city to latitude and longitude
3. Fetch weather data
4. Store API response in React state
5. Render current weather
6. Render hourly forecast
7. Render daily forecast

Keep API-related code inside `services/weatherApi.js`.

Components should not contain large API request implementations.

---

## State Management

Use React state initially.

Likely state:

```js
const [weather, setWeather] = useState(null);
const [city, setCity] = useState("Vancouver");
const [unit, setUnit] = useState("celsius");
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
const [savedCities, setSavedCities] = useState([]);
```

Do not add Redux unless the application becomes complex enough to justify it.

---

## API Flow

The expected flow is:

```text
User searches city
      ↓
Update city/search value
      ↓
Find latitude + longitude
      ↓
Request weather data
      ↓
Receive API response
      ↓
Update React state
      ↓
React re-renders weather UI
```

Use `async/await` for API requests.

Example pattern:

```js
const loadWeather = async () => {
  try {
    setLoading(true);
    setError(null);

    const data = await getWeather(city);

    setWeather(data);
  } catch (error) {
    setError("Unable to load weather.");
  } finally {
    setLoading(false);
  }
};
```

---

## Loading and Error States

Do not assume API data exists immediately.

Handle:

- Initial loading
- Search loading
- Invalid city
- Network errors
- Missing API values

Example:

```jsx
if (loading) {
  return <div>Loading weather...</div>;
}

if (error) {
  return <div>{error}</div>;
}
```

Avoid accessing nested weather properties until the data is available.

---

## Coding Guidelines

When modifying this project:

1. Understand the existing code before making changes.
2. Prefer small, focused changes.
3. Do not rewrite unrelated files.
4. Do not install packages unless necessary.
5. Do not change the selected UI direction without being asked.
6. Keep components reusable and easy to understand.
7. Prefer clear variable and function names.
8. Avoid overly complex abstractions.
9. Keep API logic separate from UI components.
10. Preserve responsive behavior.
11. Check desktop and mobile layouts after UI changes.
12. Do not commit or push Git changes automatically.

---

## React Guidelines

Prefer functional components and hooks.

Use:
- `useState`
- `useEffect`
- props
- reusable components
- `.map()` for forecast lists
- conditional rendering

Avoid unnecessary state.

If a value can be calculated from existing state/props, calculate it instead of creating additional state.

---

## Styling Guidelines

Prefer Tailwind utility classes.

Keep repeated styles organized and readable.

Example:

```jsx
<div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md">
```

Use responsive classes such as:

```text
sm:
md:
lg:
xl:
```

Design mobile-first where practical.

---

## Images

Use a large location/weather image only where it adds visual value, mainly the current-weather card.

Do not use photographic backgrounds on every weather card.

Weather forecast sections should primarily use weather icons.

Possible image source:
- Unsplash
- Pexels

Ensure the image remains readable by adding a gradient or dark overlay behind text.

---

## Icons

Use **Lucide React** for normal UI icons.

Examples:

```js
import {
  Search,
  MapPin,
  Wind,
  Droplets,
  Eye,
  Menu,
  Heart,
  Settings,
} from "lucide-react";
```

Use a dedicated weather icon set for:
- Clear
- Partly cloudy
- Cloudy
- Rain
- Snow
- Thunderstorm

Do not mix unrelated icon styles throughout the UI.

---

## Initial Goal

The first milestone is:

> Recreate the selected WeatherNow design using mock data and make it responsive on desktop and mobile.

Do not focus on advanced features until the core UI is complete.

After that, connect the weather API and progressively add functionality.

---

## Future Improvements

Possible later features:

- Current device location
- Dark mode
- Weather alerts
- Air quality
- Sunrise and sunset
- Precipitation charts
- Temperature charts
- Weather maps
- Recently searched cities
- Favorite city management

These are future enhancements and should not block the initial implementation.
