import React, { useState, useEffect } from 'react';
import { Shield, Database, Lock, Eye, FileText, UserCheck, RefreshCw, Mail, X } from 'lucide-react';

interface PrivacyPolicyProps {
  darkMode: boolean;
  setActiveTab: (tab: string) => void;
}

const SECTIONS = [
  { id: 'intro', title: 'Introducción y Marco Legal', icon: FileText },
  { id: 'datos', title: 'Datos que Recopilamos', icon: Database },
  { id: 'finalidad', title: 'Finalidad del Tratamiento', icon: Eye },
  { id: 'cookies', title: 'Cookies y Terceros', icon: Shield },
  { id: 'comparticion', title: 'Compartición y Conservación', icon: RefreshCw },
  { id: 'derechos', title: 'Derechos del Titular (ARCO)', icon: UserCheck },
  { id: 'seguridad', title: 'Seguridad y Menores', icon: Lock },
  { id: 'contacto', title: 'Modificaciones y Contacto', icon: Mail },
];

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ darkMode, setActiveTab }) => {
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
              setActiveTab('home'); // Regresa a la pantalla principal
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
            Políticas de Privacidad
          </h1>
          <p className={`text-sm md:text-base max-w-3xl leading-relaxed
            ${darkMode ? 'text-slate-300' : 'text-slate-700'}
          `}>
            <strong>APEX INMOBILIARIA S.A.C.</strong> respeta la privacidad de sus usuarios y se compromete a proteger los datos personales que recopila a través de su sitio web y demás canales digitales, de conformidad con la legislación vigente de la República del Perú.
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
            
            <section id="datos" className={`p-8 rounded-2xl shadow-sm border scroll-mt-28 transition-all duration-300 hover:shadow-md ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}`}>
              <h2 className="text-2xl font-black mb-6 text-[#AC8233] flex items-center gap-3">
                <Database size={24} /> Datos Personales que Recopilamos
              </h2>
              <p className="mb-4">Podemos recopilar información personal cuando el usuario:</p>
              <ul className="list-disc pl-6 mb-6 space-y-2 text-sm md:text-base">
                <li>Completa formularios de contacto.</li>
                <li>Solicita información sobre inmuebles o servicios.</li>
                <li>Se comunica con nuestro equipo comercial o administrativo.</li>
                <li>Se registra en nuestras plataformas digitales.</li>
                <li>Participa en promociones, encuestas o campañas comerciales.</li>
              </ul>
              <p className="mb-4">Entre los datos que podrían recopilarse se encuentran:</p>
              <ul className="list-disc pl-6 space-y-2 text-sm md:text-base">
                <li>Nombres y apellidos.</li>
                <li>Documento de identidad y Número telefónico.</li>
                <li>Dirección de correo electrónico y de domicilio.</li>
                <li>Información relacionada con requerimientos inmobiliarios.</li>
                <li>Datos técnicos de navegación (dirección IP, navegador, etc.).</li>
              </ul>
            </section>

            <section id="finalidad" className={`p-8 rounded-2xl shadow-sm border scroll-mt-28 ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}`}>
              <h2 className="text-2xl font-black mb-6 text-[#AC8233] flex items-center gap-3">
                <Eye size={24} /> Finalidad del Tratamiento de Datos
              </h2>
              <p className="mb-4">Los datos personales recopilados podrán ser utilizados para:</p>
              <ul className="list-disc pl-6 space-y-2 text-sm md:text-base">
                <li>Atender consultas, solicitudes y requerimientos de los usuarios.</li>
                <li>Brindar información sobre inmuebles, proyectos inmobiliarios y servicios ofrecidos.</li>
                <li>Gestionar procesos de compra, venta, alquiler o intermediación inmobiliaria.</li>
                <li>Elaborar propuestas comerciales y realizar seguimiento.</li>
                <li>Cumplir obligaciones contractuales, legales y regulatorias.</li>
                <li>Mejorar la experiencia de navegación y optimizar nuestros servicios.</li>
                <li>Enviar comunicaciones informativas, promocionales o comerciales cuando el usuario haya otorgado su consentimiento.</li>
              </ul>
            </section>

            <section id="cookies" className={`p-8 rounded-2xl shadow-sm border scroll-mt-28 ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}`}>
              <h2 className="text-2xl font-black mb-6 text-[#AC8233] flex items-center gap-3">
                <Shield size={24} /> Cookies y Terceros
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <p><strong>Cookies y Tecnologías Similares:</strong> Nuestro sitio web puede utilizar cookies y herramientas similares para mejorar la experiencia de navegación. Permiten reconocer preferencias, analizar estadísticas y optimizar el funcionamiento. Puede bloquearlas en su navegador, aunque algunas funcionalidades podrían verse afectadas.</p>
                <p><strong>Contenido de Terceros:</strong> El sitio web puede incluir enlaces, mapas, videos o redes sociales de terceros. La interacción con dichos servicios está sujeta a las políticas de cada proveedor, sobre las cuales Apex Inmobiliaria no ejerce control.</p>
              </div>
            </section>

            <section id="comparticion" className={`p-8 rounded-2xl shadow-sm border scroll-mt-28 ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}`}>
              <h2 className="text-2xl font-black mb-6 text-[#AC8233] flex items-center gap-3">
                <RefreshCw size={24} /> Compartición y Conservación
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <p><strong>Compartición:</strong> Apex Inmobiliaria podrá compartir información personal únicamente cuando sea necesario para la prestación de servicios, exista obligación legal, el usuario haya otorgado consentimiento, o para proteger derechos legítimos de la empresa. Se adoptarán medidas de seguridad correspondientes.</p>
                <p><strong>Conservación:</strong> Los datos serán conservados durante el tiempo necesario para cumplir las finalidades recopiladas y obligaciones legales o tributarias. Cumplida la finalidad, podrán ser eliminados o anonimizados.</p>
              </div>
            </section>

            <section id="derechos" className={`p-8 rounded-2xl shadow-sm border scroll-mt-28 ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}`}>
              <h2 className="text-2xl font-black mb-6 text-[#AC8233] flex items-center gap-3">
                <UserCheck size={24} /> Derechos del Titular (ARCO)
              </h2>
              <p className="mb-4">El titular de los datos personales podrá ejercer los derechos reconocidos por la legislación peruana:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm md:text-base mb-4">
                <div className={`p-4 rounded-xl border border-transparent ${darkMode ? 'bg-[#0a0f19] border-[#1f2e4d]' : 'bg-[#e6ecf5] border-[#d2dbe8]'}`}>• Derecho de información y acceso.</div>
                <div className={`p-4 rounded-xl border border-transparent ${darkMode ? 'bg-[#0a0f19] border-[#1f2e4d]' : 'bg-[#e6ecf5] border-[#d2dbe8]'}`}>• Derecho de actualización y rectificación.</div>
                <div className={`p-4 rounded-xl border border-transparent ${darkMode ? 'bg-[#0a0f19] border-[#1f2e4d]' : 'bg-[#e6ecf5] border-[#d2dbe8]'}`}>• Derecho de cancelación y oposición.</div>
                <div className={`p-4 rounded-xl border border-transparent ${darkMode ? 'bg-[#0a0f19] border-[#1f2e4d]' : 'bg-[#e6ecf5] border-[#d2dbe8]'}`}>• Derecho de revocación del consentimiento.</div>
              </div>
              <p className="text-sm">Para ejercer estos derechos, comuníquese a través de nuestros canales de contacto indicados al final de esta política.</p>
            </section>

            <section id="seguridad" className={`p-8 rounded-2xl shadow-sm border scroll-mt-28 ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}`}>
              <h2 className="text-2xl font-black mb-6 text-[#AC8233] flex items-center gap-3">
                <Lock size={24} /> Seguridad y Menores de Edad
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <p><strong>Security:</strong> Apex Inmobiliaria adopta medidas técnicas, organizativas y administrativas destinadas a proteger los datos personales contra accesos no autorizados. Sin embargo, ningún sistema de transmisión o almacenamiento electrónico puede garantizar seguridad absoluta.</p>
                <p><strong>Menores de Edad:</strong> Nuestros servicios están dirigidos a personas mayores de edad. No recopilamos deliberadamente datos personales de menores sin la autorización correspondiente de sus padres o tutores legales.</p>
              </div>
            </section>

            <section id="contacto" className={`p-8 rounded-2xl shadow-sm border scroll-mt-28 ${darkMode ? 'bg-[#131d31] border-[#1f2e4d]' : 'bg-[#f0f4f9] border-[#d2dbe8]'}`}>
              <h2 className="text-2xl font-black mb-6 text-[#AC8233] flex items-center gap-3">
                <Mail size={24} /> Modificaciones y Contacto
              </h2>
              <p className="mb-6 text-sm md:text-base">Apex Inmobiliaria podrá actualizar esta Política de Privacidad en cualquier momento. Las modificaciones entrarán en vigencia desde su publicación en el sitio web.</p>
              
              <div className={`p-6 rounded-xl border ${darkMode ? 'bg-[#0a0f19] border-[#1f2e4d]' : 'bg-[#e6ecf5] border-[#d2dbe8]'}`}>
                <h4 className="font-black text-[#AC8233] mb-4">Contacto de Protección de Datos:</h4>
                <ul className="space-y-2 text-sm md:text-base">
                  <li><strong>Empresa:</strong> APEX INMOBILIARIA S.A.C.</li>
                  <li><strong>Correo electrónico:</strong> contacto@apexinmobiliaria.com</li>
                  <li><strong>Sitio web:</strong> www.apexinmobiliaria.com</li>
                  <li><strong>Teléfono:</strong> +51 987 654 321</li>
                </ul>
              </div>
            </section>

          </main>
        </div>
      </div>
    </div>
  );
};