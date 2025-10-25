import React from "react";
import { Search, MapPin, Loader2 } from "lucide-react";

type HeaderProps = {
  onSearch: (city: string) => void;
  unit: "C" | "F";
  setUnit: (u: "C" | "F") => void;
  onUseLocation: () => void;     
  locating?: boolean;    
};

const Header: React.FC<HeaderProps> = ({ onSearch, unit, setUnit, onUseLocation, locating }) => {
  const [query, setQuery] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0D1126] text-textOnDark border-b border-darkBorder/60">
      <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-8 py-4 grid grid-cols-12 items-center gap-4">
        
        {/* Left: Logo + Location */}
        <div className="col-span-12 sm:col-span-5 lg:col-span-3 flex items-center gap-4">
          <img
            src="/logo.png"
            alt="Weather Application"
            className="h-10 w-10 rounded-md"
          />
         <button
  title="Use my location"
  onClick={onUseLocation}
  disabled={locating}
  className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-darkBorder
             text-white/80 hover:bg-white/5 transition disabled:opacity-60 disabled:cursor-not-allowed"
  aria-busy={locating}
>
  {locating ? <Loader2 className="w-5 h-5 animate-spin" /> : <MapPin className="w-5 h-5" />}
</button>
        </div>

        {/* Title */}
        <h1
          className="col-span-12 lg:col-span-6 text-center text-2xl font-semibold text-brand-white
                     order-[-1] sm:order-none"
        >
          Weather Application
        </h1>

        {/* Right: Search + Unit toggle */}
        <div className="col-span-12 sm:col-span-7 lg:col-span-3 flex items-center justify-start lg:justify-end gap-3">
          
          {/* Search bar with button inside */}
          <form
            onSubmit={handleSubmit}
            className="relative flex items-center flex-1 sm:flex-none w-full sm:w-[300px] lg:w-[360px]
                       rounded-full bg-[#141A33] border border-darkBorder shadow-sm overflow-hidden"
          >
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="search"
              placeholder="Search cities..."
              className="w-full pl-6 pr-12 py-2 bg-transparent text-white placeholder:text-white/50
                         focus:outline-none focus:ring-2 focus:ring-brand-teal/50"
            />
            <button
              title="Search"
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full h-8 w-8 flex items-center justify-center
                         bg-brand-blue text-white hover:bg-brand-teal transition shadow-sm"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* °C / °F  Unit Toggle */}
          <div
            role="tablist"
            aria-label="Temperature unit"
            className="inline-flex items-center rounded-full border border-darkBorder bg-[#141A33] p-1"
          >
            <button
              role="tab"
              aria-selected={unit === "C"}
              onClick={() => setUnit("C")}
              className={`px-3 py-1.5 text-sm rounded-full transition ${
                unit === "C"
                  ? "bg-brand-blue text-white shadow-sm"
                  : "text-white/70 hover:text-white"
              }`}
            >
              °C
            </button>
            <button
              role="tab"
              aria-selected={unit === "F"}
              onClick={() => setUnit("F")}
              className={`px-3 py-1.5 text-sm rounded-full transition ${
                unit === "F"
                  ? "bg-brand-blue text-white shadow-sm"
                  : "text-white/70 hover:text-white"
              }`}
            >
              °F
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
