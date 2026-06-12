import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  BedDouble, 
  Bath, 
  Maximize, 
  Layers, 
  Calendar, 
  Check, 
  Minus 
} from 'lucide-react';
import type { Property } from '../data/properties';

interface PropertyModalProps {
  property: Property;
  onClose: () => void;
  darkMode: boolean;
}

export const PropertyModal: React.FC<PropertyModalProps> = ({ property, onClose, darkMode }) => {
  const [selectedImage, setSelectedImage] = useState(property.image);
  const [visitDate, setVisitDate] = useState('2026-05-27');
  const [visitTime, setVisitTime] = useState('10:00');
  const [booked, setBooked] = useState(false);

  const handleBookVisit = (e: React.FormEvent) => {
    e.preventDefault();
    setBooked(true);
    setTimeout(() => {
      setBooked(false);
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
      
      {/* Modal Card wrapper */}
      <div className={`relative w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row transition-all duration-300 max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible
        ${darkMode ? 'bg-[#0f1624] text-white border border-purple-900/30' : 'bg-white text-slate-800'}
      `}>
        
        {/* Neon Green Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-55 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500 text-white transition-all hover:scale-108 hover:bg-purple-600 active:scale-95 shadow-md"
        >
          <X size={20} strokeWidth={2.5} />
        </button>

        {/* LEFT SIDE: Image Gallery & Main Description */}
        <div className="md:w-7/12 p-6 flex flex-col justify-between">
          <div>
            {/* Big Main Image Showcase */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-inner">
              <img 
                src={selectedImage} 
                alt={property.name} 
                className="h-full w-full object-cover transition-all duration-500"
              />
              
              {/* Badges on main image */}
              <div className="absolute bottom-4 left-4 flex gap-2">
                <span className="rounded-md bg-[#4d7c0f] px-3 py-1 font-sans text-[10px] font-black uppercase tracking-wider text-white">
                  {property.availableTag || 'DISPONIBLE'}
                </span>
                {property.vipTag && (
                  <span className="rounded-md bg-[#1e0a3c] px-3 py-1 font-sans text-[10px] font-black uppercase tracking-wider text-purple-200 border border-purple-800/30">
                    VIP
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Navigation Gallery */}
            {property.additionalImages && property.additionalImages.length > 0 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                {property.additionalImages.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`relative aspect-[4/3] w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all
                      ${selectedImage === img 
                        ? 'border-purple-600 scale-102 shadow-md' 
                        : 'border-transparent hover:border-slate-300'
                      }
                    `}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Property Titles & Location */}
            <div className="mt-6 text-left">
              <h3 className="text-2xl font-black tracking-tight text-purple-700 font-sans uppercase leading-snug">
                {property.name}
              </h3>
              
              <div className="mt-2.5 flex items-center gap-2 text-xs font-semibold text-slate-400 font-sans">
                <MapPin size={15} className="text-purple-500 shrink-0" />
                <span>{property.location}</span>
              </div>
            </div>

            {/* Specs row cards */}
            <div className={`mt-6 grid grid-cols-4 gap-3 rounded-2xl p-4 text-left
              ${darkMode ? 'bg-purple-950/20 border border-purple-900/10' : 'bg-slate-50 border border-slate-100'}
            `}>
              <div>
                <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">Habitaciones</span>
                <div className="mt-1 flex items-center gap-1.5">
                  <BedDouble size={14} className="text-purple-500 shrink-0" />
                  <span className="text-xs font-black">{property.bedrooms} Bed</span>
                </div>
              </div>
              <div>
                <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">Baños</span>
                <div className="mt-1 flex items-center gap-1.5">
                  <Bath size={14} className="text-purple-500 shrink-0" />
                  <span className="text-xs font-black">{property.bathrooms} Bath</span>
                </div>
              </div>
              <div>
                <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">Área Total</span>
                <div className="mt-1 flex items-center gap-1.5">
                  <Maximize size={14} className="text-purple-500 shrink-0" />
                  <span className="text-xs font-black">{property.area} m²</span>
                </div>
              </div>
              <div>
                <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">Servicios</span>
                <div className="mt-1 flex items-center gap-1.5">
                  <Layers size={14} className="text-purple-500 shrink-0" />
                  <span className="text-xs font-black truncate">{property.services || 'Estándar'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing bottom container */}
          <div className="mt-6 flex items-baseline gap-2 text-left border-t border-slate-100 pt-4">
            <span className="text-xs font-bold text-slate-400 font-sans">
              {property.priceLabel || 'Precio'}:
            </span>
            <span className="text-3xl font-black text-[#4d7c0f] font-sans">
              {property.currency} {property.price.toLocaleString('es-PE')}
            </span>
          </div>
        </div>

        {/* RIGHT SIDE: Referral, Distribution, Amenities & Booking */}
        <div className={`md:w-5/12 p-6 flex flex-col justify-between border-l text-left
          ${darkMode ? 'bg-purple-950/10 border-purple-900/20' : 'bg-slate-50/70 border-slate-100'}
        `}>
          <div className="space-y-6">
            
            {/* Location & Reference */}
            {property.reference && (
              <div>
                <h5 className="text-[10px] font-black uppercase tracking-widest text-purple-600 font-sans">
                  Ubicación y Referencia
                </h5>
                <p className="mt-2 text-xs font-bold leading-relaxed text-slate-500 font-sans">
                  {property.reference}
                </p>
              </div>
            )}

            {/* Distribution */}
            {property.distribution && property.distribution.length > 0 && (
              <div>
                <h5 className="text-[10px] font-black uppercase tracking-widest text-purple-600 font-sans">
                  Distribución
                </h5>
                <ul className="mt-2.5 space-y-2">
                  {property.distribution.map((dist, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs font-semibold leading-relaxed text-slate-500 font-sans">
                      <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4d7c0f]" />
                      <span>{dist}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Amenities and Details */}
            {property.amenities && property.amenities.length > 0 && (
              <div>
                <h5 className="text-[10px] font-black uppercase tracking-widest text-purple-600 font-sans mb-3">
                  Amenidades y Detalles
                </h5>
                <div className="space-y-2.5">
                  {property.amenities.map((amenity, idx) => {
                    const isPositive = amenity.type === 'positive';
                    return (
                      <div 
                        key={idx} 
                        className={`flex items-center gap-3 rounded-xl p-3 border transition-colors
                          ${isPositive 
                            ? darkMode
                              ? 'bg-purple-950/20 border-purple-900/10 text-slate-200'
                              : 'bg-white border-slate-200/50 text-slate-700 shadow-sm'
                            : darkMode
                              ? 'bg-rose-950/10 border-rose-900/10 text-rose-300'
                              : 'bg-rose-50/50 border-rose-100 text-rose-700'
                          }
                        `}
                      >
                        <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg
                          ${isPositive ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100/80 text-rose-500'}
                        `}>
                          {isPositive ? <Check size={14} strokeWidth={3} /> : <Minus size={14} strokeWidth={3} />}
                        </div>
                        <span className="text-xs font-bold font-sans">{amenity.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Booking / Appointment Form */}
          <div className="mt-8 border-t border-slate-200/55 pt-6">
            <h5 className="text-sm font-extrabold tracking-tight text-slate-800 dark:text-white font-sans mb-4">
              Agendar una Visita
            </h5>

            {booked ? (
              <div className="rounded-xl bg-emerald-100 p-4 text-center text-emerald-800 border border-emerald-200">
                <p className="text-xs font-bold font-sans">
                  ¡Visita solicitada para el {visitDate} a las {visitTime}!
                </p>
                <p className="mt-0.5 text-[10px] font-semibold font-sans">
                  Nos comunicaremos contigo para confirmar.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookVisit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 mb-1 font-sans">
                      Fecha
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className={`w-full rounded-xl border px-3 py-2.5 font-sans text-xs font-bold focus:outline-none focus:border-purple-600
                          ${darkMode ? 'bg-slate-900 border-purple-900/30 text-white' : 'bg-white border-slate-200 text-slate-800'}
                        `}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-wider text-slate-400 mb-1 font-sans">
                      Hora
                    </label>
                    <input
                      type="time"
                      value={visitTime}
                      onChange={(e) => setVisitTime(e.target.value)}
                      className={`w-full rounded-xl border px-3 py-2.5 font-sans text-xs font-bold focus:outline-none focus:border-purple-600
                        ${darkMode ? 'bg-slate-900 border-purple-900/30 text-white' : 'bg-white border-slate-200 text-slate-800'}
                      `}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-500 py-3.5 px-4 font-sans text-xs font-black uppercase tracking-wider text-white shadow-md hover:bg-purple-600 transition-all active:scale-98"
                >
                  <Calendar size={15} strokeWidth={2.5} />
                  <span>Confirmar Visita</span>
                </button>
                
                <span className="block text-[8px] font-black text-center tracking-wider text-slate-400 uppercase font-sans mt-2">
                  SUJETO A CONFIRMACIÓN DEL AGENTE APEX
                </span>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
