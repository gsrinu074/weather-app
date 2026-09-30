// Display:
//   City and region
// - Current temperature
// - Weather condition
// - Feels-like temperature
// - Weather icon
// - Humidity
// - Wind speed
// - Visibility
import "./CurrentWeather.css";
import clearDayIcon from "../../assets/icons/clear-day.svg";

export function CurrentWeather() {
  return (
    <div className="flex justify-center ">
      <div className="currentWeatherContainer p-4 h-[350px] w-3/5 rounded-lg bg-blue-900/70 border-5 white text-white">
        <div className="text-base font-bold ">Vancouver, BC</div>
        <div className="text-sm pl-4 text-base text-white/80 font-normal ">
          Mon, May 12 10:30 AM
        </div>
        <div className="flex items-center">
          <img src={clearDayIcon} alt="Clear day" className="h-20 w-20" />
          <div className="flex items-start">
            <span className="text-7xl font-semibold leading-none">22</span>
            <span className="mt-1 text-2xl font-medium">°C</span>
          </div>
        </div>
        <div>Feels like 23°C</div>
        <div className="font-semibold">Clear Skies</div>
        <div className="w-full mt-5 rounded-2xl border border-white/15 bg-blue-900/40 backdrop-blur-md px-5 py-3 text-white shadow-lg h-15 flex items-center">
          <div className="flex-1 text-center ">A</div>

          <div className="h-8 w-px bg-white/20 " />

          <div className="flex-1 text-center">B</div>

          <div className="h-8 w-px bg-white/20" />

          <div className="flex-1 text-center">C</div>
        </div>
      </div>
      <div className="w-100 h-100 border"></div>
    </div>
  );
}X
