import React, { useState } from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import type { Property } from '../data/properties';
import { PropertyModal } from './PropertyModal';

interface PropertyGridProps {
  properties: Property[];
  darkMode: boolean;
}

export const PropertyGrid: React.FC<PropertyGridProps> = ({ properties, darkMode }) => {
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering card modal open
    setFavorites(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const formatPrice = (price: number, currency: string) => {
    return `${currency} ${price.toLocaleString('es-PE')}`;
  };

  return (
    <section id="inmuebles-section" className="mt-16 w-full text-left">
      {/* Grid Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className={`text-3xl font-extrabold tracking-tight font-sans
            ${darkMode ? 'text-white' : 'text-slate-900'}
          `}>
            Proyectos Destacados
          </h3>
          <p className="mt-1.5 text-sm font-semibold text-slate-500 font-sans">
            Propiedades exclusivas seleccionadas para ti.
          </p>
        </div>
        <a 
          href="#todos" 
          className="group inline-flex items-center gap-1.5 text-sm font-bold text-purple-500 hover:text-purple-700 transition-colors font-sans"
        >
          <span>Ver todos</span>
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </a>
      </div>

      {/* Property Cards Grid with elegant padding and alignment */}
      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {properties.length === 0 ? (
          <div className={`col-span-full rounded-3xl border-2 border-dashed py-20 text-center
            ${darkMode ? 'border-purple-900/30' : 'border-slate-200'}
          `}>
            <p className="text-sm font-bold text-slate-400 font-sans">
              No se encontraron propiedades que coincidan con los filtros de búsqueda.
            </p>
          </div>
        ) : (
          properties.map((property) => {
            const isFav = !!favorites[property.id];
            return (
              <div 
                key={property.id}
                onClick={() => setSelectedProperty(property)}
                className={`group overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl cursor-pointer
                  ${darkMode 
                    ? 'bg-[#0f1624] text-white shadow-[0_15px_35px_rgba(0,0,0,0.6)]' 
                    : 'bg-white border border-slate-100 text-slate-800 shadow-[0_10px_30px_rgba(15,23,42,0.02)]'
                  }
                `}
              >
                {/* Image Container with Badges */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img 
                    src={property.image} 
                    alt={property.name} 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-106"
                  />
                  
                  {/* Tag Badge */}
                  {property.tag && (
                    <span className="absolute top-4 left-4 rounded-lg bg-purple-600 px-3 py-1 font-sans text-[10px] font-extrabold uppercase tracking-wider text-white">
                      {property.tag}
                    </span>
                  )}

                  {/* Heart Favorite Toggle Button */}
                  <button 
                    onClick={(e) => toggleFavorite(property.id, e)}
                    className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-md backdrop-blur-sm transition-all hover:scale-108 active:scale-95"
                  >
                    <Heart 
                      size={18} 
                      className={`transition-colors ${isFav ? 'fill-rose-500 text-rose-500' : 'text-slate-400 hover:text-rose-500'}`} 
                    />
                  </button>
                </div>

                {/* Property Information */}
                <div className="p-6">
                  {/* Name and Price */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className={`text-base font-black font-sans leading-snug line-clamp-2 transition-colors
                        ${darkMode ? 'group-hover:text-purple-400' : 'group-hover:text-purple-700'}
                      `}>
                        {property.name}
                      </h4>
                      <p className="mt-1.5 text-xs font-semibold text-slate-450 font-sans">
                        {property.location}
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className={`my-5 h-[1px]
                    ${darkMode 
                      ? 'bg-gradient-to-r from-transparent via-purple-500/10 to-transparent' 
                      : 'bg-slate-100'
                    }
                  `} />

                  {/* Price and Details Container aligned perfectly */}
                  <div className="flex justify-between items-center">
                    <span className="text-base font-extrabold text-[#4d7c0f] font-sans whitespace-nowrap">
                      {formatPrice(property.price, property.currency)}
                    </span>
                    
                    {/* Specs list details inline */}
                    <div className="flex gap-3 text-[10px] font-bold text-slate-400 font-sans">
                      <span>{property.bedrooms} Dorm</span>
                      <span>{property.bathrooms} Baños</span>
                      <span>{property.area} m²</span>
                    </div>
                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>

      {/* Property Details Modal Overlay */}
      {selectedProperty && (
        <PropertyModal 
          property={selectedProperty} 
          onClose={() => setSelectedProperty(null)} 
          darkMode={darkMode}
        />
      )}
    </section>
  );
};
