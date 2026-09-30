import { Header } from "./components/Header/Header";
import backgroundImage from "./assets/images/backgroundImage.jpg";
import { CurrentWeather } from "./components/CurrentWeather/CurrentWeather";

export function HomePage() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="min-h-screen bg-gradient-to-b from-blue-900/70 to-blue-950/90">
        <Header />
        <CurrentWeather />
      </div>
    </div>
  );
}
