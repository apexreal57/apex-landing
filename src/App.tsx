import { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { Hero } from './components/Hero';
import { PropertyGrid } from './components/PropertyGrid';
import { Features } from './components/Features';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfService } from './components/TermsOfService';
import { properties } from './data/properties';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false); // Default to Light Mode
  const [isMinimized, setIsMinimized] = useState(false); // Collapse sidebar state

  // Trigger HTML class for vanilla Tailwind dark mode support
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Filter States
  const [location, setLocation] = useState('todos');
  const [budget, setBudget] = useState(400000);
  const [operationType, setOperationType] = useState<'todos' | 'alquiler' | 'venta'>('todos');

  // Filter properties in real-time
  const filteredProperties = properties.filter((property) => {
    const matchesLocation = location === 'todos' || property.location.toLowerCase().includes(location.toLowerCase());
    const matchesBudget = property.price <= budget;
    const matchesOperation = operationType === 'todos' || property.type === operationType;

    return matchesLocation && matchesBudget && matchesOperation;
  });

  const handleSearch = () => {
    const resultsElement = document.getElementById('inmuebles-section');
    if (resultsElement) {
      resultsElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300
      ${darkMode ? 'bg-gradient-to-br from-[#19253B] via-[#0f1624] to-[#070b12] text-white dark-premium-glow' : 'bg-[#f9fafb] text-slate-800'}
    `}>
      
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        isMinimized={isMinimized}
        setIsMinimized={setIsMinimized}
      />

      {/* Main Layout Area - responsive padding adjusting dynamically on minimize */}
      <div className={`flex flex-col min-h-screen transition-all duration-300 
        ${isMinimized ? 'lg:pl-20' : 'lg:pl-72'}
      `}>
        
        {/* Mobile Header - styled without hard border line, using soft shadow instead */}
        <header className={`sticky top-0 z-30 flex h-16 w-full items-center justify-between px-6 backdrop-blur-md lg:hidden transition-all duration-300
          ${darkMode 
            ? 'bg-[#0f1624]/80 text-white shadow-[0_4px_20px_rgba(0,0,0,0.6)]' 
            : 'bg-white/80 text-slate-800 shadow-[0_4px_20px_rgba(15,23,42,0.04)]'
          }
        `}>
          <div className="flex items-center">
            <img 
              src="/apex-logotipo.svg" 
              alt="Apex Inmobiliaria" 
              className={`h-10 w-auto object-contain transition-all duration-300 ${darkMode ? 'brightness-0 invert' : ''}`} 
            />
          </div>
          
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className={`rounded-xl p-2 active:scale-95 transition-all
              ${darkMode ? 'text-slate-200 hover:bg-white/5' : 'text-slate-600 hover:bg-slate-50'}
            `}
          >
            <Menu size={22} />
          </button>
        </header>

        {/* Scrollable Main Content */}
        <main className="flex-1 px-4 py-8 md:px-8 max-w-7xl w-full mx-auto">
          
          {/* VISTA DE INICIO (Landing Page) */}
          {activeTab === 'home' && (
            <div className="space-y-12 animate-fade-in">
              
              {/* Hero Showcase with custom high contrast background */}
              <div className="animate-fade-in-up">
                <Hero 
                  location={location}
                  setLocation={setLocation}
                  budget={budget}
                  setBudget={setBudget}
                  operationType={operationType}
                  setOperationType={setOperationType}
                  onSearch={handleSearch}
                  darkMode={darkMode}
                />
              </div>

              {/* Inmuebles Section */}
              <div id="inmuebles-section" className="scroll-mt-6 animate-fade-in-up delay-100">
                <PropertyGrid properties={filteredProperties} darkMode={darkMode} />
              </div>

              {/* Servicios Section */}
              <div id="servicios-section" className="scroll-mt-6 animate-fade-in-up delay-200">
                <Features darkMode={darkMode} />
              </div>

              {/* Publicidad Section CTA styled with soft shadows instead of hard borders */}
              <section 
                id="publicidad-section" 
                className={`scroll-mt-6 mt-20 overflow-hidden rounded-[32px] transition-all duration-300 py-16 px-8 md:px-16 text-left border
                  ${darkMode 
                    ? 'bg-[#0f1624]/60 text-white shadow-[0_20px_50px_rgba(0,0,0,0.8),_0_0_30px_rgba(172,130,51,0.02)] border-purple-950/20' 
                    : 'bg-white text-slate-800 border-transparent shadow-[0_15px_40px_rgba(15,23,42,0.05)]'
                  }
                `}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
                  
                  {/* Text Content left */}
                  <div className="lg:col-span-7">
                    <span className="text-xs font-black tracking-widest text-purple-500 uppercase font-sans">
                      Potencia tus Ventas
                    </span>
                    <h3 className={`mt-2.5 text-3xl md:text-4xl font-extrabold tracking-tight font-sans uppercase leading-tight
                      ${darkMode ? 'text-white' : 'text-slate-900'}
                    `}>
                      ¿Quieres anunciar tu propiedad con nosotros?
                    </h3>
                    <p className="mt-4 text-sm font-semibold text-slate-400 font-sans leading-relaxed max-w-xl">
                      Posiciona tus inmuebles frente a miles de inversionistas y clientes de alto perfil que visitan nuestra red inmobiliaria premium mensualmente. Consigue cierres hasta 5 veces más rápido.
                    </p>

                    {/* Highlights Grid - border lines removed and replaced with elegant, soft shadows */}
                    <div className="mt-8 grid grid-cols-2 gap-4">
                      <div className={`p-4 rounded-2xl transition-all duration-300 border
                        ${darkMode 
                          ? 'bg-[#19253B]/30 shadow-[0_4px_20px_rgba(0,0,0,0.5)] border-purple-950/10' 
                          : 'bg-slate-50 border-transparent shadow-[0_4px_20px_rgba(15,23,42,0.02)]'
                        }
                      `}>
                        <span className="block text-2xl font-black text-purple-500">100K+</span>
                        <span className="text-xs font-bold text-slate-400">Visitas Mensuales</span>
                      </div>
                      <div className={`p-4 rounded-2xl transition-all duration-300 border
                        ${darkMode 
                          ? 'bg-[#19253B]/30 shadow-[0_4px_20px_rgba(0,0,0,0.5)] border-purple-950/10' 
                          : 'bg-slate-50 border-transparent shadow-[0_4px_20px_rgba(15,23,42,0.02)]'
                        }
                      `}>
                        <span className="block text-2xl font-black text-purple-500">5x</span>
                        <span className="text-xs font-bold text-slate-400">Mayor Conversión</span>
                      </div>
                    </div>
                  </div>

                  {/* CTA Action WhatsApp Card */}
                  <div className="lg:col-span-5 w-full flex justify-center">
                    <div className={`rounded-3xl p-8 w-full max-w-sm text-center transition-all duration-300
                      ${darkMode 
                        ? 'bg-[#0f1624] shadow-[0_15px_40px_rgba(0,0,0,0.6)] border border-purple-950/20' 
                        : 'bg-slate-50 shadow-sm border border-slate-200/50'
                      }
                    `}>
                      <h4 className="text-lg font-black font-sans mb-2">Paquetes Premium</h4>
                      <p className="text-xs font-semibold text-slate-400 font-sans mb-6">
                        Elige el plan ideal para destacar tus desarrollos y listados de inmediato.
                      </p>

                      {/* Official WhatsApp Logo SVG Button */}
                      <a 
                        href="https://wa.me/51987654321?text=Hola,%20estoy%20interesado%20en%20anunciar%20mi%20propiedad%20con%20ustedes%20en%20Apex%20Elite."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#25D366] py-3.5 px-4 font-sans text-sm font-black text-white hover:bg-[#20ba5a] hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all active:scale-98 shadow-md"
                      >
                        {/* WhatsApp Icon */}
                        <svg 
                          className="h-5 w-5 shrink-0 fill-current" 
                          viewBox="0 0 24 24" 
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.517 2.266 2.27 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.528 2.019 14.07 1 11.993 1c-5.438 0-9.863 4.37-9.867 9.8-.001 1.73.457 3.418 1.323 4.925l-.972 3.55 3.633-.952zm11.144-6.136c-.303-.151-1.793-.883-2.058-.979-.266-.096-.459-.144-.653.144-.194.288-.75.945-.918 1.137-.168.192-.337.216-.64.066-1.548-.775-2.605-1.345-3.64-3.117-.274-.469.274-.436.786-1.453.084-.168.042-.314-.02-.441-.063-.127-.531-1.277-.728-1.75-.192-.463-.387-.4-.531-.407-.137-.007-.294-.009-.451-.009-.157 0-.412.059-.627.288-.216.23-.824.806-.824 1.967 0 1.162.846 2.28 1.011 2.45.166.172 1.666 2.544 4.037 3.568.564.244 1.004.389 1.347.498.567.18 1.083.155 1.492.094.456-.068 1.794-.733 2.048-1.441.253-.708.253-1.314.177-1.441-.076-.127-.274-.202-.577-.354z" />
                        </svg>
                        <span>Contactar por WhatsApp</span>
                      </a>
                    </div>
                  </div>

                </div>
              </section>

              {/* Contacto Section */}
              <div id="contacto-section" className="scroll-mt-6">
                <ContactForm darkMode={darkMode} />
              </div>

            </div>
          )}

          {/* VISTA DE POLÍTICAS DE PRIVACIDAD */}
          {activeTab === 'privacy' && (
            <PrivacyPolicy darkMode={darkMode} setActiveTab={setActiveTab} />
          )}

          {/* VISTA DE TÉRMINOS Y CONDICIONES */}
          {activeTab === 'terms' && (
            <TermsOfService darkMode={darkMode} setActiveTab={setActiveTab} />
          )}

          {/* Footer Component */}
          <Footer darkMode={darkMode} setActiveTab={setActiveTab} />

        </main>
      </div>

    </div>
  );
}

export default App;