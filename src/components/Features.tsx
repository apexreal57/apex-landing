import React from 'react';
import { BarChart3, Scale, ShieldCheck } from 'lucide-react';

interface FeaturesProps {
  darkMode: boolean;
}

export const Features: React.FC<FeaturesProps> = ({ darkMode }) => {
  const featuresList = [
    {
      title: 'Market Analysis',
      icon: BarChart3,
      desc: 'Evaluación precisa del mercado para asegurar el mejor precio para tu propiedad o inversión.'
    },
    {
      title: 'Legal Security',
      icon: Scale,
      desc: 'Asesoría legal integral en todos los contratos y trámites para tu total tranquilidad.'
    },
    {
      title: 'Concierge Service',
      icon: ShieldCheck,
      desc: 'Atención personalizada y exclusiva 24/7 para resolver cualquier inquietud durante el proceso.'
    }
  ];

  return (
    <section id="servicios-section" className={`mt-20 w-full rounded-[32px] py-16 px-8 border transition-colors duration-300
      ${darkMode 
        ? 'bg-[#19253B]/20 border-purple-950/20' 
        : 'bg-slate-50/50 border-slate-100'
      }
    `}>
      <div className="text-center">
        <h3 className={`text-3xl font-extrabold tracking-tight font-sans
          ${darkMode ? 'text-white' : 'text-slate-900'}
        `}>
          Te acompañamos en cada paso
        </h3>
        <p className="mt-2 max-w-2xl mx-auto text-sm font-semibold text-slate-500 font-sans leading-relaxed">
          Experiencia premium garantizada para que tu inversión sea segura y satisfactoria.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
        {featuresList.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div 
              key={idx}
              className={`flex flex-col items-center text-center p-8 rounded-3xl border transition-all duration-300 hover:shadow-md
                ${darkMode 
                  ? 'bg-[#0f1624]/75 border-purple-950/20 text-white hover:border-purple-800/40 shadow-inner' 
                  : 'bg-white border-slate-100 text-slate-800 hover:border-purple-100 shadow-sm'
                }
              `}
            >
              {/* Purple Circle Icon Container */}
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl mb-6
                ${darkMode ? 'bg-purple-900/30 text-purple-400' : 'bg-purple-100/70 text-purple-600'}
              `}>
                <Icon size={22} strokeWidth={2} />
              </div>

              {/* Title */}
              <h4 className="text-lg font-bold font-sans mb-3">
                {feat.title}
              </h4>

              {/* Description */}
              <p className="text-sm font-semibold text-slate-550 font-sans leading-relaxed">
                {feat.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
