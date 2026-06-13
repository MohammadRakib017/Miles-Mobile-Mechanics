import { useState, useEffect } from 'react';
import { Phone, Menu, X, Wrench, AlertCircle, Clock } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);

    // Dynamic local time indicator
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* Emergency Breakdown Marquee Ribbon */}
      <div className="bg-red-700 text-white text-xs md:text-sm font-semibold px-4 py-2 flex items-center justify-between shadow-inner relative z-50">
        <div className="flex items-center gap-2 animate-pulse">
          <span className="bg-white text-red-700 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-sm">Emergency</span>
          <span className="flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            Stranded in KY? Call Now for Fast On-Site Dispatch
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:flex items-center gap-1.5 text-xs text-red-100 uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5" />
            Local Hodgenville Time: {currentTime || '9:11 AM'}
          </span>
          <a
            href="tel:+12709890620"
            className="bg-white hover:bg-gray-100 text-red-700 px-3 py-1 rounded text-xs transition font-black tracking-wider shadow-sm flex items-center gap-1"
            id="emergency_ribbon_call_cta"
          >
            <Phone className="w-3 h-3 fill-current" />
            +1 270-989-0620
          </a>
        </div>
      </div>

      {/* Main Premium Navbar Body */}
      <nav
        className={`w-full py-4 px-4 md:px-8 border-b transition-all duration-300 ${
          isScrolled
            ? 'bg-black/95 backdrop-blur-md shadow-lg border-gray-800'
            : 'bg-black/85 backdrop-blur-sm border-gray-900'
        }`}
        aria-label="Primary Navigation"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo Brand Brandings */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 text-left group"
            id="navbar_logo_title"
          >
            <div className="bg-gradient-to-br from-red-600 to-red-800 p-2 rounded-lg text-white border border-red-500 shadow-md transform group-hover:scale-105 transition-transform duration-200">
              <Wrench className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <p className="text-white font-black text-lg md:text-xl tracking-tight leading-none uppercase">
                Miles <span className="text-red-600 font-bold font-display">Mobile</span>
              </p>
              <p className="text-gray-400 font-mono tracking-widest text-[9px] uppercase mt-0.5 font-medium">
                Mechanics • Hodgenville, KY
              </p>
            </div>
          </button>

          {/* Desktop Links Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-300 hover:text-white transition font-medium text-sm tracking-wide"
              id="nav_link_about"
            >
              Why Miles
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-gray-300 hover:text-white transition font-medium text-sm tracking-wide"
              id="nav_link_services"
            >
              Our Services
            </button>
            <button
              onClick={() => scrollToSection('estimator')}
              className="text-gray-300 hover:text-white transition font-medium text-sm tracking-wide flex items-center gap-1"
              id="nav_link_estimator"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse mr-1"></span>
              Repair Estimator
            </button>
            <button
              onClick={() => scrollToSection('working')}
              className="text-gray-300 hover:text-white transition font-medium text-sm tracking-wide"
              id="nav_link_working"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('service-areas')}
              className="text-gray-300 hover:text-white transition font-medium text-sm tracking-wide"
              id="nav_link_areas"
            >
              Service Area Map
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-gray-300 hover:text-white transition font-medium text-sm tracking-wide"
              id="nav_link_faq"
            >
              Common FAQs
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => scrollToSection('dispatch-form')}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded text-xs uppercase tracking-wider transition border border-red-500 shadow-md shadow-red-900/20"
              id="nav_cta_dispatch"
            >
              Request Mobile Service
            </button>
          </div>

          {/* Mobile Hamburguer Action Buttons */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white p-1 rounded transition focus:outline-none focus:ring-2 focus:ring-red-600"
              aria-label={isOpen ? "Close Menu" : "Open Menu"}
              id="navbar_mobile_toggle"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-[102px] bg-black/98 z-40 lg:hidden animate-fade-in border-t border-gray-900">
          <div className="flex flex-col p-6 space-y-5">
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-300 hover:text-white text-lg font-bold text-left py-2 border-b border-gray-900"
              id="mobile_nav_about"
            >
              Why Miles Mechanics
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-gray-300 hover:text-white text-lg font-bold text-left py-2 border-b border-gray-900"
              id="mobile_nav_services"
            >
              Our Services
            </button>
            <button
              onClick={() => scrollToSection('estimator')}
              className="text-gray-300 hover:text-white text-lg font-bold text-left py-3 border-b border-gray-900 flex items-center justify-between"
              id="mobile_nav_estimator"
            >
              <span>Instant Repair Estimator</span>
              <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">Interactive</span>
            </button>
            <button
              onClick={() => scrollToSection('working')}
              className="text-gray-300 hover:text-white text-lg font-bold text-left py-2 border-b border-gray-900"
              id="mobile_nav_working"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('service-areas')}
              className="text-gray-300 hover:text-white text-lg font-bold text-left py-2 border-b border-gray-900"
              id="mobile_nav_areas"
            >
              Service Area Map
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-gray-300 hover:text-white text-lg font-bold text-left py-2 border-b border-gray-900"
              id="mobile_nav_faq"
            >
              Common FAQs
            </button>

            <div className="pt-6 flex flex-col gap-3">
              <a
                href="tel:+12709890620"
                className="bg-gray-900 hover:bg-gray-800 border border-gray-800 py-3 rounded-md text-white font-black text-center text-lg tracking-wider transition flex items-center justify-center gap-2"
                id="mobile_nav_tel_cta"
              >
                <Phone className="w-5 h-5 text-red-600 fill-current animate-bounce" />
                +1 270-989-0620
              </a>
              <button
                onClick={() => scrollToSection('dispatch-form')}
                className="bg-red-600 hover:bg-red-700 text-white py-3.5 rounded-md font-bold text-center text-sm uppercase tracking-wider transition border border-red-500"
                id="mobile_nav_request_cta"
              >
                Request Mobile Service
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
