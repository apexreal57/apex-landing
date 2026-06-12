import React from 'react';
import { 
  Home, 
  Building2, 
  Handshake, 
  Megaphone, 
  HelpCircle,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  isMinimized: boolean;
  setIsMinimized: (val: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, 
  setActiveTab, 
  isOpen, 
  setIsOpen,
  darkMode,
  toggleDarkMode,
  isMinimized,
  setIsMinimized
}) => {
  const menuItems = [
    { id: 'home', name: 'Home', icon: Home },
    { id: 'inmuebles', name: 'Inmuebles', icon: Building2 },
    { id: 'servicios', name: 'Servicios', icon: Handshake },
    { id: 'publicidad', name: 'Publicidad', icon: Megaphone },
    { id: 'contacto', name: 'Contacto', icon: HelpCircle },
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed bottom-0 top-0 left-0 z-50 flex flex-col justify-between py-8 transition-all duration-300 ease-in-out lg:translate-x-0 border-r
        ${isMinimized ? 'w-20 px-3' : 'w-72 px-6'}
        ${darkMode 
          ? 'bg-[#0a0f19] border-transparent text-white shadow-[10px_0_40px_rgba(0,0,0,0.7)]' 
          : 'bg-white border-slate-100 text-slate-900 shadow-lg shadow-slate-200/50'
        }
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Brand Header */}
        <div>
          {/* Mantenemos h-16 para estabilidad de alineación */}
          <div className="flex items-center justify-between h-16">
            {!isMinimized ? (
              <div className="flex w-full items-center">
                {/* Logo principal significativamente más grande (w-60) y sin max-h-16 */}
                <img 
                  src="/apex-logotipo.svg" 
                  alt="Apex Elite" 
                  className={`w-60 h-auto object-contain transition-all duration-300 ${darkMode ? 'brightness-0 invert' : ''}`} 
                />
              </div>
            ) : (
              <div className="flex w-full justify-center">
                {/* Favicon para el menú minimizado sigue igual */}
                <img 
                  src="/favicon.svg" 
                  alt="Apex Icon" 
                  className={`w-10 max-h-10 object-contain transition-all duration-300 ${darkMode ? 'brightness-0 invert' : ''}`} 
                />
              </div>
            )}
            
            {/* Mobile Close Button */}
            <button 
              className={`rounded-lg p-1.5 lg:hidden transition-colors
                ${darkMode ? 'text-slate-400 hover:bg-white/5' : 'text-slate-500 hover:bg-slate-50'}
              `}
              onClick={() => setIsOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="mt-10 space-y-2.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false);
                    
                    if (item.id === 'home') {
                      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
                    } else {
                      setTimeout(() => {
                        document.getElementById(`${item.id}-section`)?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }
                  }}
                  title={isMinimized ? item.name : undefined}
                  // Se mantiene h-12 para estabilidad vertical
                  className={`
                    relative flex h-12 items-center rounded-xl font-sans text-sm font-bold transition-all duration-200
                    ${isMinimized ? 'w-full justify-center px-0' : 'w-full gap-4 px-4'}
                    ${isActive 
                      ? darkMode
                        ? 'text-purple-400 bg-purple-600/15 border border-purple-500/10'
                        : 'text-purple-700 bg-purple-550/5 border border-purple-100/50 shadow-sm'
                      : darkMode
                        ? 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent'
                    }
                  `}
                >
                  <Icon size={18} className={isActive ? 'text-purple-500' : darkMode ? 'text-slate-400' : 'text-slate-500'} />
                  {!isMinimized && <span>{item.name}</span>}
                  {isActive && (
                    <div className={`absolute top-3 bottom-3 w-1 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]
                      ${isMinimized ? 'left-1' : 'left-1.5'}
                    `} />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Area */}
        <div className="space-y-4">
          
          {/* Day / Night Theme Toggle */}
          <button 
            onClick={toggleDarkMode}
            title={isMinimized ? (darkMode ? 'Modo Claro' : 'Modo Oscuro') : undefined}
            // Se mantiene h-12
            className={`
              flex h-12 items-center justify-between rounded-xl font-sans text-xs font-bold transition-all active:scale-98 border
              ${isMinimized ? 'w-full justify-center px-0 border-transparent' : 'w-full gap-3 px-4'}
              ${darkMode 
                ? 'bg-purple-950/20 text-purple-300 hover:bg-purple-950/40 border-purple-900/30' 
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-200/50'
              }
            `}
          >
            {isMinimized ? (
              darkMode ? <Moon size={16} className="text-purple-400" /> : <Sun size={16} className="text-amber-500" />
            ) : (
              <>
                <div className="flex items-center gap-2.5">
                  {darkMode ? <Moon size={16} className="text-purple-400" /> : <Sun size={16} className="text-amber-500" />}
                  <span>{darkMode ? 'Modo Oscuro' : 'Modo Claro'}</span>
                </div>
                <div className={`h-5 w-9 rounded-full p-0.5 transition-colors duration-200 flex items-center ${darkMode ? 'bg-purple-600 justify-end' : 'bg-slate-350 justify-start'}`}>
                  <div className={`h-4 w-4 rounded-full bg-white shadow-sm`} />
                </div>
              </>
            )}
          </button>

          {/* Minimize / Maximize Sidebar Action Button */}
          <button 
            onClick={() => setIsMinimized(!isMinimized)}
            // Se mantiene h-[50px]
            className={`
              flex h-[50px] w-full items-center justify-center gap-2.5 rounded-xl font-sans text-sm font-black transition-all active:scale-97 border
              ${darkMode 
                ? 'bg-[#19253B]/50 border-purple-950/30 text-white hover:bg-[#19253B]/80 hover:shadow-[0_0_15px_rgba(172,130,51,0.15)]' 
                : 'bg-slate-100 border-slate-200/50 text-slate-800 hover:bg-slate-200/80 shadow-inner'
              }
            `}
          >
            {isMinimized ? (
              <ChevronRight size={18} strokeWidth={2.5} />
            ) : (
              <>
                <ChevronLeft size={18} strokeWidth={2.5} />
                <span>Minimizar Menú</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
};