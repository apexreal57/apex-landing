import React from 'react';
import { Globe, Search, ChevronDown } from 'lucide-react';
import heroMansionImg from '../assets/hero_mansion.png';

interface HeroProps {
  location: string;
  setLocation: (loc: string) => void;
  budget: number;
  setBudget: (budget: number) => void;
  operationType: 'todos' | 'alquiler' | 'venta';
  setOperationType: (type: 'todos' | 'alquiler' | 'venta') => void;
  onSearch: () => void;
  darkMode: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  location,
  setLocation,
  budget,
  setBudget,
  operationType,
  setOperationType,
  onSearch,
  darkMode
}) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
      maximumFractionDigits: 0
    }).format(val).replace('PEN', 'S/');
  };

  return (
    <section className="relative w-full overflow-hidden rounded-[32px] shadow-xl">
      {/* Background Image Container with Premium Multi-Layer Obsidian Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroMansionImg} 
          alt="Luxury Villa background" 
          className="h-full w-full object-cover object-center scale-102"
        />
        
        {/* Dark Vignette Overlay for premium high contrast pure black base */}
        <div className={`absolute inset-0 transition-colors duration-300
          ${darkMode 
            ? 'bg-gradient-to-b from-black/85 via-black/60 to-black/90' 
            : 'bg-gradient-to-b from-black/65 via-black/40 to-black/70'
          }
        `} />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-24 md:py-36 text-center">
        {/* Main Header with high contrast shadow */}
        <h2 className="max-w-4xl text-4xl font-extrabold tracking-tight text-white md:text-6xl drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] leading-tight font-sans">
          El hogar de tus sueños <br />
          <span className="bg-gradient-to-r from-purple-300 via-white to-purple-500 bg-clip-text text-transparent drop-shadow-md">
            es aquí y ahora
          </span>
        </h2>

        {/* Floating Search Widget Container - Compact vertical padding to reduce overall height */}
        <div className={`relative overflow-visible mt-14 w-full max-w-4xl rounded-3xl py-4 px-6 md:py-5 md:px-8 pr-12 lg:pr-16 backdrop-blur-md transition-all duration-300
          ${darkMode 
            ? 'bg-[#0f1624]/90 text-white shadow-[0_15px_40px_rgba(0,0,0,0.8),_0_0_30px_rgba(172,130,51,0.08)] border border-purple-950/20' 
            : 'bg-white/95 text-slate-800 shadow-[0_15px_40px_rgba(15,23,42,0.08)]'
          }
        `}>
          {/* Main 11-column grid excluding the absolute button on the right */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-11 lg:items-center">
            
            {/* Custom Location Selector Dropdown */}
            <div className="text-left lg:col-span-4 pb-1 lg:pb-0">
              <label className={`flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider
                ${darkMode ? 'text-purple-400' : 'text-purple-600'}
              `}>
                <Globe size={14} />
                <span>Selección de Ubicación</span>
              </label>
              
              <div className="relative mt-2 flex items-center">
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={`w-full appearance-none bg-transparent font-sans text-sm font-bold pr-8 focus:outline-none cursor-pointer transition-colors
                    ${darkMode ? 'text-white' : 'text-slate-800'}
                  `}
                >
                  <option value="todos" className={darkMode ? 'bg-[#0f1624] text-white' : 'bg-white text-slate-800'}>Todas las ubicaciones</option>
                  <option value="Trujillo" className={darkMode ? 'bg-[#0f1624] text-white' : 'bg-white text-slate-800'}>Trujillo, Perú (Sector A+)</option>
                  <option value="San Isidro" className={darkMode ? 'bg-[#0f1624] text-white' : 'bg-white text-slate-800'}>San Isidro, Lima</option>
                  <option value="Miraflores" className={darkMode ? 'bg-[#0f1624] text-white' : 'bg-white text-slate-800'}>Miraflores, Lima</option>
                </select>
                <ChevronDown size={16} className="absolute right-0 pointer-events-none text-purple-500 font-extrabold" />
              </div>
            </div>

            {/* Budget Range Slider */}
            <div className="text-left lg:col-span-4 pb-1 lg:pb-0 lg:px-4">
              <div className="flex justify-between items-center text-xs font-extrabold uppercase tracking-wider">
                <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>Rango Presupuesto</span>
                <span className={`font-mono font-black ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                  {formatCurrency(budget)}
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="400000"
                step="500"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-purple-200/20 accent-purple-650"
              />
            </div>

            {/* Operation Selector Toggle */}
            <div className="text-left lg:col-span-3 pb-1 lg:pb-0 lg:pl-4">
              <label className={`text-xs font-extrabold uppercase tracking-wider block mb-1.5
                ${darkMode ? 'text-slate-400' : 'text-slate-500'}
              `}>
                Filtro de operación
              </label>
              <div className={`inline-flex rounded-xl p-1
                ${darkMode ? 'bg-white/5' : 'bg-slate-100'}
              `}>
                {(['todos', 'alquiler', 'venta'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setOperationType(type)}
                    className={`
                      rounded-lg px-3 py-1.5 font-sans text-[10px] font-black uppercase tracking-wider transition-all
                      ${operationType === type 
                        ? 'bg-purple-600 text-white shadow-md' 
                        : darkMode 
                          ? 'text-slate-400 hover:text-white' 
                          : 'text-slate-500 hover:text-slate-800'
                      }
                    `}
                  >
                    {type === 'todos' ? 'TODOS' : type === 'alquiler' ? 'ALQUILER' : 'VENTA'}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Neon Search Button - Absolutely positioned to half-float on the right edge of the card */}
          <button 
            onClick={onSearch}
            className="absolute right-3 lg:-right-6 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-purple-500 text-white transition-all hover:scale-110 hover:shadow-[0_0_20px_rgba(172,130,51,0.6)] active:scale-95 shadow-[0_4px_18px_rgba(172,130,51,0.4)] border border-purple-500/40 z-20 cursor-pointer"
          >
            <Search size={18} strokeWidth={3} />
          </button>
        </div>
      </div>
    </section>
  );
};
