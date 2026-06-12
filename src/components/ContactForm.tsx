import React, { useState } from 'react';
import { CheckCircle2, ChevronDown } from 'lucide-react';

interface ContactFormProps {
  darkMode: boolean;
}

export const ContactForm: React.FC<ContactFormProps> = ({ darkMode }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    operation: 'vender'
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setError('Por favor, completa todos los campos.');
      return;
    }
    setError('');
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', operation: 'vender' });
    }, 4500);
  };

  const benefits = [
    'Fotografías profesionales',
    'Marketing digital dirigido',
    'Cierre rápido y seguro'
  ];

  return (
    <section id="contacto-section" className={`mt-20 overflow-hidden rounded-[32px] transition-colors duration-300 text-white border
      ${darkMode 
        ? 'bg-[#0f1624] border-purple-950/20 shadow-[0_0_30px_rgba(172,130,51,0.05)]' 
        : 'bg-[#19253B] border-transparent shadow-2xl shadow-purple-950/20'
      }
    `}>
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 px-8 py-16 md:px-16">
        
        {/* Left Side Content */}
        <div className="lg:col-span-7 text-left">
          <span className="text-xs font-bold tracking-widest text-purple-400 uppercase font-sans">
            ¿Quieres vender o alquilar?
          </span>
          <h3 className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tight text-white font-sans uppercase">
            ¿Eres Propietario?
          </h3>
          <p className="mt-4 max-w-lg text-slate-300 font-sans text-sm font-semibold leading-relaxed">
            Vende o alquila tu propiedad con la red inmobiliaria más exclusiva. Obtén una tasación gratuita hoy mismo.
          </p>

          {/* Benefits Checkmarks */}
          <ul className="mt-8 space-y-3.5">
            {benefits.map((benefit, idx) => (
              <li key={idx} className="flex items-center gap-3 font-sans text-sm font-bold text-slate-200">
                <CheckCircle2 size={18} className="text-purple-400 fill-purple-400/10 shrink-0" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side Form Card */}
        <div className="lg:col-span-5 w-full">
          <div className={`rounded-3xl p-8 shadow-xl border transition-colors duration-300
            ${darkMode 
              ? 'bg-[#0a0f19] border-purple-900/20 text-white' 
              : 'bg-white border-slate-100 text-slate-800'
            }
          `}>
            <h4 className={`text-xl font-extrabold font-sans mb-6
              ${darkMode ? 'text-white' : 'text-slate-950'}
            `}>
              Contáctanos
            </h4>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4 animate-bounce">
                  <CheckCircle2 size={24} />
                </div>
                <p className={`text-sm font-bold font-sans
                  ${darkMode ? 'text-white' : 'text-slate-800'}
                `}>
                  ¡Solicitud enviada con éxito!
                </p>
                <p className="text-xs text-slate-400 font-sans mt-1">
                  Un asesor premium se pondrá en contacto contigo pronto.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                {/* Full Name Input */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 font-sans">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    placeholder="Escribe tu nombre"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full rounded-xl border px-4 py-3 font-sans text-sm font-semibold focus:border-purple-600 focus:outline-none transition-colors
                      ${darkMode 
                        ? 'bg-[#19253B]/50 border-purple-900/30 text-white placeholder:text-slate-600 focus:border-purple-500' 
                        : 'bg-white border-slate-200 text-slate-800 placeholder:text-slate-400'
                      }
                    `}
                  />
                </div>

                {/* Phone Input */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 font-sans">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    placeholder="Ej. +51 987 654 321"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full rounded-xl border px-4 py-3 font-sans text-sm font-semibold focus:border-purple-600 focus:outline-none transition-colors
                      ${darkMode 
                        ? 'bg-[#19253B]/50 border-purple-900/30 text-white placeholder:text-slate-600 focus:border-purple-500' 
                        : 'bg-white border-slate-200 text-slate-800 placeholder:text-slate-400'
                      }
                    `}
                  />
                </div>

                {/* Customized Premium Operation Dropdown Select */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 font-sans">
                    Tipo de operación
                  </label>
                  <div className="relative flex items-center">
                    <select
                      value={formData.operation}
                      onChange={(e) => setFormData({ ...formData, operation: e.target.value })}
                      className={`w-full appearance-none rounded-xl border px-4 py-3 font-sans text-sm font-semibold focus:border-purple-600 focus:outline-none transition-colors cursor-pointer pr-10
                        ${darkMode 
                          ? 'bg-[#19253B]/50 border-purple-900/30 text-white focus:border-purple-500' 
                          : 'bg-white border-slate-200 text-slate-850'
                        }
                      `}
                    >
                      <option value="vender" className={darkMode ? 'bg-[#0f1624] text-white' : 'bg-white'}>Vender</option>
                      <option value="alquilar" className={darkMode ? 'bg-[#0f1624] text-white' : 'bg-white'}>Alquilar</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-4 pointer-events-none text-purple-500 font-extrabold" />
                  </div>
                </div>

                {/* Submit Error Display */}
                {error && (
                  <p className="text-xs font-bold text-rose-500 font-sans">
                    {error}
                  </p>
                )}

                {/* Submit CTA Button */}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-purple-600 py-3.5 px-4 font-sans text-sm font-bold text-white shadow-md hover:bg-purple-700 hover:shadow-purple-500/10 transition-all active:scale-98"
                >
                  Solicitar Asesoría
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
