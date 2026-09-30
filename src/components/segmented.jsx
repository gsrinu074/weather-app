import { useState } from "react";

export function Segmented() {
  const [unit, setUnit] = useState("C");

  return (
    <div className="inline-flex rounded-full bg-white/20 p-1">
      <button
        onClick={() => setUnit("C")}
        className={`rounded-full px-4 py-2 text-sm font-medium transition ${
          unit === "C"
            ? "bg-white text-blue-950"
            : "text-white hover:bg-white/10"
        }`}
      >
        °C
      </button>

      <button
        onClick={() => setUnit("F")}
        className={`rounded-full px-4 py-2 text-sm font-medium transition ${
          unit === "F"
            ? "bg-white text-blue-950"
            : "text-white hover:bg-white/10"
        }`}
      >
        °F
      </button>
    </div>
  );
}
