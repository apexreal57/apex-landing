import React from 'react';

interface FooterProps {
  darkMode: boolean;
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ darkMode, setActiveTab }) => {
  const currentYear = new Date().getFullYear();
  
  // AQUÍ ESTÁ EL CAMBIO: Eliminamos las cookies y dejamos solo 2 enlaces limpios
  const footerLinks = [
    { name: 'Políticas de Privacidad', id: 'privacy' },
    { name: 'Términos y Condiciones', id: 'terms' }
  ];

  return (
    <footer className={`mt-24 w-full py-10 px-8 transition-all duration-300 rounded-[24px] mb-6
      ${darkMode 
        ? 'bg-[#0a0f19] text-slate-400 shadow-[0_-15px_35px_rgba(0,0,0,0.55)]' 
        : 'bg-white text-slate-600 shadow-[0_-15px_35px_rgba(15,23,42,0.04)]'
      }
    `}>
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between text-center md:text-left">
        
        {/* Brand / Company Left */}
        <div className="space-y-2">
          <div className={`text-sm font-black font-sans tracking-wide
            ${darkMode ? 'text-purple-400' : 'text-slate-700'}
          `}>
            Apex Inmobiliaria
          </div>
          <div className={`text-[10px] font-bold font-sans
            ${darkMode ? 'text-slate-500' : 'text-slate-400'}
          `}>
            © {currentYear} Apex Inmobiliaria. All rights reserved.
          </div>
        </div>

        {/* Footer Navigation Links Center */}
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2">
          {footerLinks.map((link, idx) => (
            <button 
              key={idx}
              onClick={() => {
                setActiveTab(link.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-xs font-bold transition-colors font-sans
                ${darkMode ? 'text-slate-450 hover:text-white' : 'text-slate-450 hover:text-slate-800'}
              `}
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Social Media and Contact Right */}
        <div className="flex justify-center items-center gap-4">
          {/* Facebook SVG */}
          <a 
            href="https://www.facebook.com/profile.php?id=61590581035512&rdid=T3BPf5p10ZSqoX1U&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1LYZNToZ5u%2F#" 
            target="_blank"
            rel="noopener noreferrer"
            title="Facebook"
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-all hover:scale-108 active:scale-95
              ${darkMode 
                ? 'bg-white/5 text-slate-300 hover:text-white hover:bg-white/10' 
                : 'bg-slate-50 text-slate-550 hover:text-purple-700 shadow-sm border border-slate-200/60'
              }
            `}
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
            </svg>
          </a>

          {/* WhatsApp SVG (Relleno) */}
          <a 
            href="https://wa.me/51973289386" 
            target="_blank" 
            rel="noopener noreferrer"
            title="Contactar por WhatsApp"
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-all hover:scale-108 active:scale-95
              ${darkMode 
                ? 'bg-white/5 text-slate-300 hover:text-green-400 hover:bg-white/10' 
                : 'bg-slate-50 text-slate-550 hover:text-green-600 shadow-sm border border-slate-200/60'
              }
            `}
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.396.018 12.032c0 2.123.551 4.116 1.585 5.867L0 24l6.294-1.652a11.83 11.83 0 005.756 1.488h.005c6.633 0 12.029-5.396 12.029-12.032 0-3.217-1.252-6.242-3.525-8.516z" />
            </svg>
          </a>
        </div>

      </div>
    </footer>
  );
};