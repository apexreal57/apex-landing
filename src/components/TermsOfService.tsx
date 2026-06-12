import React, { useState, useEffect } from 'react';
import { FileText, UserCheck, Building, Shield, Scale, Mail, AlertTriangle, BookOpen, X } from 'lucide-react';

interface TermsOfServiceProps {
  darkMode: boolean;
  setActiveTab: (tab: string) => void;
}

const SECTIONS = [
  { id: 'intro', title: 'Información General y Objeto', icon: BookOpen },
  { id: 'uso', title: 'Capacidad y Uso Adecuado', icon: UserCheck },
  { id: 'servicios', title: 'Inmuebles y Precios', icon: Building },
  { id: 'propiedad', title: 'Propiedad Intelectual', icon: Shield },
  { id: 'privacidad', title: 'Protección de Datos', icon: FileText },
  { id: 'responsabilidad', title: 'Garantías e Indemnidad', icon: AlertTriangle },
  { id: 'legales', title: 'Disposiciones Legales', icon: Scale },
  { id: 'contacto', title: 'Contacto', icon: Mail },
];

export const TermsOfService: React.FC<TermsOfServiceProps> = ({ darkMode, setActiveTab }) => {
  const [activeSection, setActiveSection] = useState('intro');

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-15% 0px -75% 0px', // detects active section in upper-middle viewport
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    SECTIONS.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100; // offset to accommodate the header
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="font-sans relative animate-fade-in">
      <div className="max-w-6xl mx-auto relative">
        
        {/* Header Banner */}
        <div id="intro" className={`mb-12 p-8 md:p-12 rounded-[24px] shadow-md border scroll-mt-28 animate-fade-in-up relative
          ${darkMode ? 'bg-[#131d31] border-[#1f2e4d] text-white' : 'bg-[#f0f4f9] border-[#d2dbe8]'}
        `}>
          {/* Botón de Cerrar (X) */}
          <button
            onClick={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`absolute top-6 right-6 p-2 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 z-10
              ${darkMode 
                ? 'text-slate-400 hover:text-white hover:bg-white/10' 
                : 'text-slate-500 hover:text-[#19263C] hover:bg-[#19263C]/10'
              }
            `}
            title="Cerrar y volver al inicio"
          >
            <X size={30} strokeWidth={2.5} />
          </button>

          <h1 className="text-3xl md:text-5xl font-black mb-4 text-[#AC8233] animate-scale-up pr-12">
            Términos y Condiciones de Uso
          </h1>
          <p className={`text-sm md:text-base max-w-3xl leading-relaxed
            ${darkMode ? 'text-slate-300' : 'text-slate-700'}
          `}>
            El acceso, navegación y utilización de este portal administrado por <strong>APEX INMOBILIARIA S.A.C.</strong> implica la aceptación plena y sin reservas de los presentes Términos y Condiciones.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Sidebar Index (Sticky) */}
          <aside className="w-full lg:w-1/4 animate-fade-in-up delay-100">
            <div className={`sticky top-24 p-6 rounded-2xl shadow-md border
              ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}
            `}>
              <h3 className="font-black text-lg mb-6 text-[#AC8233]">Índice</h3>
              <nav className="flex flex-col space-y-2">
                {SECTIONS.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`text-left px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-3 relative overflow-hidden group cursor-pointer
                      ${activeSection === section.id 
                        ? 'bg-gradient-to-r from-[#AC8233]/15 to-[#AC8233]/5 text-[#AC8233]' 
                        : darkMode 
                          ? 'text-slate-400 hover:bg-white/5 hover:text-slate-200' 
                          : 'text-[#19263C]/70 hover:bg-[#19263C]/5 hover:text-[#19263C]'
                      }
                    `}
                  >
                    <section.icon size={16} className={`transition-transform duration-300 group-hover:scale-110 ${activeSection === section.id ? 'text-[#AC8233]' : 'text-slate-400'}`} />
                    <span className="truncate">{section.title}</span>
                    {activeSection === section.id && (
                      <span className="absolute right-3 w-1.5 h-1.5 rounded-full bg-[#AC8233] animate-pulse" />
                    )}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content Sections */}
          <main className="w-full lg:w-3/4 space-y-8 animate-fade-in-up delay-200">
            
            <section id="intro-content" className={`p-8 rounded-2xl shadow-sm border scroll-mt-28 transition-all duration-300 hover:shadow-md ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}`}>
              <h2 className="text-2xl font-black mb-6 text-[#AC8233] flex items-center gap-3">
                <BookOpen size={24} /> 1. Información General y Objeto
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <p><strong>1.1 Información General:</strong> El presente sitio web es administrado por Apex Inmobiliaria S.A.C. (en adelante, "Apex Inmobiliaria", "la Empresa", "nosotros" o "nuestro"), entidad dedicada a la promoción, comercialización, intermediación y gestión de bienes inmuebles.</p>
                <p>El acceso, navegación y utilización de este portal implica la aceptación plena y sin reservas de los presentes Términos y Condiciones, así como de las demás políticas publicadas en el sitio web. Si el usuario no está de acuerdo, deberá abstenerse de utilizar los servicios. Podremos actualizar estos términos cuando resulte necesario, entrando en vigor desde su publicación.</p>
                <p><strong>1.2 Objeto del Sitio Web (Sec. 3):</strong> La plataforma tiene como finalidad brindar información relacionada con venta y alquiler de inmuebles, proyectos inmobiliarios, servicios de intermediación, asesoría comercial y publicación de ofertas o promociones. La información publicada tiene carácter referencial y podrá ser modificada sin previo aviso.</p>
              </div>
            </section>

            <section id="uso" className={`p-8 rounded-2xl shadow-sm border scroll-mt-28 ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}`}>
              <h2 className="text-2xl font-black mb-6 text-[#AC8233] flex items-center gap-3">
                <UserCheck size={24} /> 2. Capacidad y Uso Adecuado
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <p><strong>2.1 Capacidad para Contratar (Sec. 2):</strong> Al utilizar este sitio web, el usuario declara y garantiza que tiene capacidad legal para celebrar actos jurídicos, que la información proporcionada es verdadera y actualizada, y que, en caso de actuar en representación de una persona jurídica, cuenta con las facultades necesarias.</p>
                <p><strong>2.2 Uso Adecuado (Sec. 4) y Actividades No Autorizadas (Sec. 12):</strong> El usuario se compromete a utilizar el sitio web de manera lícita. Queda estrictamente prohibido:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Realizar actividades ilícitas o contrarias a la legislación o al orden público.</li>
                  <li>Intentar acceder sin autorización a sistemas, bases de datos o vulnerar medidas de seguridad.</li>
                  <li>Introducir virus, malware o usar mecanismos automatizados para extraer información.</li>
                  <li>Publicar información falsa, engañosa o realizar actos de difamación o discriminación.</li>
                  <li>Ejecutar actividades de spam, phishing o recopilar datos de terceros sin autorización.</li>
                </ul>
                <p>El incumplimiento podrá dar lugar a la suspensión temporal o definitiva del acceso a los servicios.</p>
              </div>
            </section>

            <section id="servicios" className={`p-8 rounded-2xl shadow-sm border scroll-mt-28 ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}`}>
              <h2 className="text-2xl font-black mb-6 text-[#AC8233] flex items-center gap-3">
                <Building size={24} /> 3. Inmuebles, Precios y Disponibilidad
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <p><strong>3.1 Disponibilidad (Sec. 5):</strong> Realizamos esfuerzos razonables para mantener el sitio web operativo; sin embargo, no garantizamos disponibilidad continua. Podremos efectuar labores de mantenimiento que impliquen interrupciones temporales sin generar derecho a compensación.</p>
                <p><strong>3.2 Información de los Inmuebles (Sec. 6):</strong> Características, dimensiones, áreas, precios, fotografías y renders tienen carácter informativo y pueden diferir del producto final. Nos reservamos el derecho de corregir errores y la disponibilidad estará sujeta a verificación.</p>
                <p><strong>3.3 Precios y Ofertas (Sec. 7):</strong> Los precios podrán ser modificados sin previo aviso, salvo oferta formalmente aceptada. La publicación de un precio no constituye una oferta contractual vinculante.</p>
                <p><strong>3.4 Actualización de Contenidos (Sec. 11):</strong> Apex Inmobiliaria procura mantener la información actualizada, pero podrían presentarse errores involuntarios. Nos reservamos el derecho de corregir o suspender transacciones basadas en información errónea.</p>
              </div>
            </section>

            <section id="propiedad" className={`p-8 rounded-2xl shadow-sm border scroll-mt-28 ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}`}>
              <h2 className="text-2xl font-black mb-6 text-[#AC8233] flex items-center gap-3">
                <Shield size={24} /> 4. Propiedad Intelectual y Terceros
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <p><strong>4.1 Propiedad Intelectual (Sec. 8):</strong> Todos los elementos de este sitio web (textos, diseños, logotipos, fotografías, software, etc.) son titularidad de Apex Inmobiliaria o terceros autorizados. Queda prohibida su reproducción o explotación sin autorización previa y por escrito.</p>
                <p><strong>4.2 Enlaces a Sitios de Terceros (Sec. 9):</strong> El sitio puede contener enlaces a plataformas administradas por terceros. No controlamos ni asumimos responsabilidad por sus contenidos o prácticas. Su acceso es bajo exclusiva responsabilidad del usuario.</p>
              </div>
            </section>

            <section id="privacidad" className={`p-8 rounded-2xl shadow-sm border scroll-mt-28 ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}`}>
              <h2 className="text-2xl font-black mb-6 text-[#AC8233] flex items-center gap-3">
                <FileText size={24} /> 5. Protección de Datos Personales
              </h2>
              <p className="mb-4 text-sm md:text-base">
                El tratamiento de los datos personales recopilados se realizará conforme a la legislación peruana (Sec. 10). La información será utilizada únicamente para los fines autorizados y detallados en nuestra Política de Privacidad. El titular podrá ejercer sus derechos de acceso, rectificación, cancelación y oposición reconocidos por la normativa.
              </p>
            </section>

            <section id="responsabilidad" className={`p-8 rounded-2xl shadow-sm border scroll-mt-28 ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}`}>
              <h2 className="text-2xl font-black mb-6 text-[#AC8233] flex items-center gap-3">
                <AlertTriangle size={24} /> 6. Garantías e Indemnidad
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <p><strong>6.1 Exclusión de Garantías (Sec. 13):</strong> No garantizamos que el servicio preocupe libre de errores técnicos o imprecisiones. El usuario utiliza el sitio bajo su propia responsabilidad. Apex Inmobiliaria y sus representantes no serán responsables por daños indirectos derivados del uso o imposibilidad de uso del sitio web.</p>
                <p><strong>6.2 Indemnidad (Sec. 14):</strong> El usuario acepta mantener indemne a Apex Inmobiliaria frente a cualquier reclamación, sanción o gasto que resulte del incumplimiento de estos términos, vulneración de derechos de terceros o uso indebido de los servicios.</p>
              </div>
            </section>

            <section id="legales" className={`p-8 rounded-2xl shadow-sm border scroll-mt-28 ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}`}>
              <h2 className="text-2xl font-black mb-6 text-[#AC8233] flex items-center gap-3">
                <Scale size={24} /> 7. Disposiciones Legales
              </h2>
              <ul className="space-y-4 text-sm md:text-base list-none">
                <li><strong>Nulidad Parcial (Sec. 15):</strong> Si alguna disposición fuese declarada inválida, no afectará la validez de las demás.</li>
                <li><strong>Vigencia y Terminación (Sec. 16):</strong> Permanecerán vigentes mientras se utilice el sitio. Podremos suspender el acceso ante indicios de incumplimiento.</li>
                <li><strong>Integridad del Acuerdo (Sec. 17):</strong> Estos términos constituyen el acuerdo completo. La falta de ejercicio de un derecho no implica su renuncia.</li>
                <li><strong>Legislación Aplicable (Sec. 18):</strong> Se rigen por las leyes de la República del Perú y cualquier controversia será resuelta ante las autoridades competentes.</li>
                <li><strong>Modificaciones (Sec. 19):</strong> Podremos actualizar estos términos por razones operativas o legales, entrando en vigor desde su publicación.</li>
              </ul>
            </section>

            <section id="contacto" className={`p-8 rounded-2xl shadow-sm border scroll-mt-28 ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}`}>
              <h2 className="text-2xl font-black mb-6 text-[#AC8233] flex items-center gap-3">
                <Mail size={24} /> 8. Contacto
              </h2>
              <p className="mb-6 text-sm md:text-base">Para consultas relacionadas con estos Términos y Condiciones, el usuario podrá comunicarse a través de nuestros canales oficiales.</p>
              
              <div className={`p-6 rounded-xl border ${darkMode ? 'bg-[#0a0f19] border-[#1f2e4d]' : 'bg-[#e6ecf5] border-[#d2dbe8]'}`}>
                <h4 className="font-black text-[#AC8233] mb-4">Información de Contacto:</h4>
                <ul className="space-y-2 text-sm md:text-base">
                  <li><strong>Empresa:</strong> APEX INMOBILIARIA S.A.C.</li>
                  <li><strong>Correo electrónico:</strong> contacto@apexinmobiliaria.pe</li>
                  <li><strong>Sitio web:</strong> www.apexinmobiliaria.pe</li>
                </ul>
              </div>
            </section>

          </main>
        </div>
      </div>
    </div>
  );
};