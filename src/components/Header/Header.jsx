import clearDayIcon from "../../assets/icons/mostly-clear-day.svg";
import { SearchBar } from "../SearchBar";
import { Segmented } from "../segmented";

export function Header() {
  return (
    <>
      <div className="order-1 flex flex-wrap items-center justify-between gap-3 p-4 ">
        <div className="flex items-center">
          <img src={clearDayIcon} alt="" className="h-15 w-15" />
          <div className="text-xl font-semibold text-white">WeatherNow</div>
        </div>
        <div className="order-2 sm:order-3">
          <Segmented />
        </div>
        <div className="order-3 w-full sm:order-2 sm:w-auto">
            
          <SearchBar />
        </div>
      </div>
    </>
  );
}
