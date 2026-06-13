import React, { useState } from 'react';
import {
  Wrench,
  ShieldCheck,
  Star,
  Clock,
  HeartHandshake,
  DollarSign,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Zap,
  Activity,
  Droplet,
  Settings,
  BatteryCharging,
  Cpu,
  Truck,
  ShieldAlert,
  ArrowRight,
  PhoneCall,
  MapPin,
  Flame,
  FileCheck
} from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceEstimator from './components/ServiceEstimator';
import ServiceAreaChecker from './components/ServiceAreaChecker';
import RequestForm from './components/RequestForm';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import { servicesData } from './data/servicesData';
import { faqData } from './data/faqData';

export default function App() {
  const [activeFAQIndex, setActiveFAQIndex] = useState<number | null>(null);

  // Scroll and focus on the Service Estimator when clicking a service item
  const handleServiceClick = (serviceId: string) => {
    // Trigger selector on estimator
    const categorySelector = document.getElementById('estimator');
    if (categorySelector) {
      categorySelector.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleFAQ = (index: number) => {
    setActiveFAQIndex(activeFAQIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 font-sans selection:bg-red-600 selection:text-white antialiased">
      {/* 1. Header Sticky Navigation */}
      <Navbar />

      {/* 2. Hero Presentation */}
      <Hero />

      {/* 3. About Section (Why Choose Us content & Trust metrics) */}
      <section className="py-20 bg-neutral-950 border-b border-neutral-900" id="about">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* About text description column */}
            <div className="lg:col-span-6 text-left space-y-6">
              <div className="inline-flex items-center gap-1.5 bg-red-950/80 border border-red-500/30 px-3 py-1 rounded-full text-[11px] font-mono font-bold text-red-400 uppercase tracking-widest">
                <HeartHandshake className="w-3.5 h-3.5 text-red-500" />
                <span>Convenient Mobile Service</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight font-display">
                Auto Shop Expertise <span className="text-red-500">Delivered Straight</span> To You
              </h2>

              <p className="text-gray-300 leading-relaxed text-sm md:text-base font-light">
                Why waste time sitting in cramped waiting rooms or spending hundreds of dollars on a tow truck setup? 
                At <strong>Miles Mobile Mechanics</strong>, we bypass the traditional repair shop inconvenience. 
                Our experienced technicians carry certified diagnostic computers, battery chargers, brake wrenches, and essential mechanical components to address common vehicle breakdowns on the spot.
              </p>

              <p className="text-gray-400 text-xs md:text-sm leading-relaxed font-light">
                Whether you are stranded at home with a dead battery, parked in an office lot with worn brake pads, or stalled on a Kentucky shoulder under warning alerts, we provide fast respond times and honest pricing. It is professional workmanship you can trust, without the towing markup.
              </p>

              {/* Six core features list (Grid) */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-900">
                <div className="flex items-start gap-2 text-left">
                  <CheckCircle text="Save Towing Cost" />
                </div>
                <div className="flex items-start gap-2 text-left">
                  <CheckCircle text="100% On-Site Service" />
                </div>
                <div className="flex items-start gap-2 text-left">
                  <CheckCircle text="Honest Flat Quotes" />
                </div>
                <div className="flex items-start gap-2 text-left">
                  <CheckCircle text="Certified Tech Team" />
                </div>
                <div className="flex items-start gap-2 text-left">
                  <CheckCircle text="Rapid Local Dispatch" />
                </div>
                <div className="flex items-start gap-2 text-left">
                  <CheckCircle text="Friendly Kentucky Care" />
                </div>
              </div>

              {/* Direct Quote Scroll Button */}
              <div className="pt-4">
                <button
                  onClick={() => document.getElementById('dispatch-form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white border border-red-500/30 px-6 py-3 rounded-lg text-xs uppercase font-black tracking-wider transition-all duration-200 inline-flex items-center gap-2"
                >
                  <span>Learn More & Book Dispatch</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Graphic feature blocks grid */}
            <div className="lg:col-span-6 relative mt-12 lg:mt-0">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-red-600/5 blur-[90px] rounded-full pointer-events-none"></div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
                
                <AboutCard
                  icon={<MapPin className="w-5 h-5 text-red-500" />}
                  title="We Come To You"
                  desc="No towing or sitting at garages. We fix your vehicle in your safe driveway, home garage, or workplace."
                />

                <AboutCard
                  icon={<Clock className="w-5 h-5 text-red-500" />}
                  title="Fast Response Times"
                  desc="Engineered starting systems and diagnostic toolkits are packed and operational for speedy dispatch."
                />

                <AboutCard
                  icon={<DollarSign className="w-5 h-5 text-red-500" />}
                  title="Honest Pricing"
                  desc="Clear diagnostic findings with flat quotes so you know precise charges before any bolt turns."
                />

                <AboutCard
                  icon={<ShieldCheck className="w-5 h-5 text-red-500" />}
                  title="Experienced Techs"
                  desc="Professional mechanics proficient in electrical alternators, starters, cooling systems, and general repairs."
                />

                <AboutCard
                  icon={<Wrench className="w-5 h-5 text-red-500" />}
                  title="Quality Repairs"
                  desc="We use premium-grade replacement parts backed by strict manufacturer warranties for safe travel."
                />

                <AboutCard
                  icon={<HeartHandshake className="w-5 h-5 text-red-500" />}
                  title="Customer Convenience"
                  desc="Keep your busy day uninterrupted while we inspect, repair, and test your automotive assets."
                />

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. Services Section (Professional list of 10 Service Cards) */}
      <section className="py-20 bg-black border-b border-neutral-900" id="services">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 bg-red-950/80 border border-red-500/30 px-3 py-1 rounded-full text-[11px] font-mono font-bold text-red-400 uppercase tracking-widest mb-3">
              <Wrench className="w-3 h-3 text-red-500 animate-spin" />
              <span>Mobile Capabilities</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight font-display">
              On-Site Mechanical <span className="text-red-500">Service Range</span>
            </h2>
            <p className="text-gray-400 mt-3 text-sm md:text-base font-light">
              We carry modern tools and professional scanners to perform the same mechanical adjustments on-site that traditional garages do, but with 100% direct driveway convenience.
            </p>
          </div>

          {/* Grid Layout listing 10 services cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 text-left">
            {servicesData.map((service, index) => {
              // Map icons dynamically
              const iconMap: Record<string, React.ReactNode> = {
                'Wrench': <Wrench className="w-5 h-5" />,
                'Cpu': <Cpu className="w-5 h-5" />,
                'ShieldAlert': <ShieldAlert className="w-5 h-5" />,
                'BatteryCharging': <BatteryCharging className="w-5 h-5" />,
                'Zap': <Zap className="w-5 h-5" />,
                'Droplet': <Droplet className="w-5 h-5" />,
                'Activity': <Activity className="w-5 h-5" />,
                'ThermometerSnowflake': <Flame className="w-5 h-5" />, // Custom visual therm
                'Settings': <Settings className="w-5 h-5" />,
                'Truck': <Truck className="w-5 h-5" />
              };

              return (
                <div
                  key={service.id}
                  className="bg-neutral-900/60 border border-neutral-800/80 p-5 rounded-2xl flex flex-col justify-between hover:border-red-600/50 hover:bg-neutral-900 group transition duration-200"
                  id={`service_card_${service.id}`}
                >
                  <div className="space-y-4">
                    {/* Header bar */}
                    <div className="flex items-center justify-between">
                      <div className="bg-red-950 text-red-400 p-2.5 rounded-xl border border-red-500/20 group-hover:scale-105 transition">
                        {iconMap[service.iconName] || <Wrench className="w-5 h-5" />}
                      </div>
                      <span className="text-[10px] font-mono text-gray-400 bg-black/60 px-2 py-0.5 rounded border border-neutral-800">
                        {service.duration}
                      </span>
                    </div>

                    {/* Description */}
                    <div>
                      <h3 className="text-sm font-bold uppercase text-white tracking-wider font-display truncate">
                        {service.title}
                      </h3>
                      <p className="text-gray-400 text-xs mt-1.5 leading-relaxed font-light line-clamp-3">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 pt-3 border-t border-neutral-800/80 flex items-center justify-between">
                    <div>
                      <p className="text-[9px] uppercase font-mono text-gray-500">Price Estimate</p>
                      <p className="text-xs font-mono font-bold text-red-500">{service.priceRange}</p>
                    </div>

                    <button
                      onClick={() => handleServiceClick(service.id)}
                      className="text-gray-400 hover:text-white text-xs font-bold uppercase font-mono flex items-center gap-1 py-1"
                      id={`estimate_nav_trigger_${service.id}`}
                    >
                      <span>Estimator</span>
                      <ArrowRight className="w-3.5 h-3.5 text-red-500 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. Interactive Pricing Estimator & Route Diagnostic */}
      <ServiceEstimator />

      {/* 6. How Mobile Service Works Block */}
      <section className="py-20 bg-black border-b border-neutral-900" id="working">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 bg-red-950/80 border border-red-500/30 px-3 py-1 rounded-full text-[11px] font-mono font-bold text-red-400 uppercase tracking-widest mb-3">
              <Clock className="w-3.5 h-3.5 text-red-500 animate-pulse" />
              <span>Step-by-Step Response</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight font-display">
              How Mobile <span className="text-red-500">Service Works</span>
            </h2>
            <p className="text-gray-400 mt-3 text-sm md:text-base font-light">
              Skip standard mechanic waiting rooms and towing charges. Our simplified 4-step dispatch structure is designed for prompt on-site diagnostics.
            </p>
          </div>

          <div className="relative">
            {/* Background connection strip (hidden on small screen) */}
            <div className="hidden lg:block absolute top-[44px] left-1/12 right-1/12 h-0.5 bg-neutral-800 z-0"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10 text-left">
              
              <StepItem
                num="01"
                title="Call or Request Service"
                desc="Call +1 270-989-0620 or submit our online dispatch request. State your location and symptoms."
              />

              <StepItem
                num="02"
                title="Vehicle Diagnosis"
                desc="Our mechanic arrives with computer scanners to perform an extensive assessment on-site."
              />

              <StepItem
                num="03"
                title="On-Site Repair"
                desc="We provide a transparent estimate before turning a bolt. Once approved, we complete the repair."
              />

              <StepItem
                num="04"
                title="Back On The Road"
                desc="Your vehicle is fully restored directly in your driveway! Pay on-site securely and enjoy safe driving."
              />

            </div>
          </div>

        </div>
      </section>

      {/* 7. Attention-Grabbing Roadside Assistance Warning panel */}
      <section className="py-16 bg-gradient-to-r from-red-950 via-neutral-950 to-red-950 border-y border-red-650" id="roadside">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
          
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-sm animate-pulse">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Roadside Rescue Alert</span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-black uppercase text-white leading-tight font-display">
              Car Died or Won't Start? <span className="text-red-500">Skip the Tow Truck fees!</span> We Come Directly to You.
            </h2>
            
            <p className="text-gray-300 text-xs md:text-sm leading-relaxed max-w-4xl font-light">
              We diagnose mechanical halts, perform emergency alternator swaps, install replacement spark plug tuning, swap out dead car batteries, check critical brakes, and resolve locked components. High-voltage jumps and on-the-spot assessments inside Hodgenville, E-town, and surroundings.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono text-gray-400 pt-2">
              <span className="flex items-center gap-1">🛑 Dead Batteries</span>
              <span className="flex items-center gap-1">🛑 No-Start Conditions</span>
              <span className="flex items-center gap-1">🛑 Alternator Failures</span>
              <span className="flex items-center gap-1">🛑 Squealing Brakes</span>
              <span className="flex items-center gap-1">🛑 Minor Mechanical Repair</span>
              <span className="flex items-center gap-1">🛑 On-Site Computer Scans</span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-center space-y-3">
            <p className="text-xs text-gray-400 text-center lg:text-left font-mono">Lead Mechanic On-Call Now:</p>
            <a
              href="tel:+12709890620"
              className="bg-red-600 hover:bg-white text-white hover:text-red-700 py-4 px-6 rounded-xl font-bold tracking-widest text-center text-lg transition duration-200 shadow-md flex items-center justify-center gap-2"
              id="emergency_road_tel_call_btn"
            >
              <PhoneCall className="w-5 h-5 text-red-500 fill-current animate-bounce shrink-0 text-white hover:text-red-700 hover:fill-red-750" />
              <span>CALL +1 270-989-0620</span>
            </a>
            <div className="text-center font-mono text-[9px] text-gray-500">
              *Avg. on-scene response: 30-45 mins inside Hodgenville/Buffalo corridor.
            </div>
          </div>

        </div>
      </section>

      {/* 8. Service Areas Checker (Interactive Location Check) */}
      <ServiceAreaChecker />

      {/* 9. Verified Customer Reviews Sections */}
      <TestimonialsSection />

      {/* 10. Frequently Asked Questions (Interactive Accordion) */}
      <section className="py-20 bg-neutral-950 border-b border-neutral-900 animate-slide-up" id="faq">
        <div className="max-w-4xl mx-auto px-4">
          
          <div className="text-center mb-16">
            <span className="inline-block bg-red-950/80 border border-red-500/30 text-red-400 text-[10px] uppercase font-mono tracking-widest font-bold px-3 py-1 rounded-full mb-3">
              Learn More
            </span>
            <h2 className="text-3xl md:text-4xl font-black uppercase text-white tracking-tight font-display">
              Frequently <span className="text-red-500">Asked Questions</span>
            </h2>
            <p className="text-gray-400 text-xs md:text-sm mt-3 font-light">
              We believe in 100% honest transparency. Find answers concerning travel, pricing, warranties, and parts below.
            </p>
          </div>

          {/* FAQS Accordion display */}
          <div className="space-y-4">
            {faqData.map((item, index) => (
              <div
                key={index}
                className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden text-left transition duration-200 hover:border-neutral-700"
                id={`faq_accordion_item_${index}`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-5 flex items-center justify-between text-left focus:outline-none"
                  aria-expanded={activeFAQIndex === index ? 'true' : 'false'}
                  id={`faq_accordion_trigger_${index}`}
                >
                  <span className="text-sm md:text-base font-bold text-white uppercase tracking-wide">
                    {item.question}
                  </span>
                  <span className="text-red-500 ml-4 shrink-0">
                    {activeFAQIndex === index ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </button>
                
                {activeFAQIndex === index && (
                  <div className="px-5 pb-5 pt-1 text-xs md:text-sm text-gray-300 leading-relaxed border-t border-neutral-850/40 animate-fade-in">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 11. Fully functional, state-handling Booking Form */}
      <RequestForm />

      {/* 12. Local-Business-Schema & Brand Footer */}
      <Footer />
    </div>
  );
}

// Quick component helpers
function CheckCircle({ text }: { text: string }) {
  return (
    <span className="flex items-center gap-1 text-[11px] font-mono uppercase font-bold text-gray-300">
      <ShieldCheck className="w-4 h-4 text-red-500 shrink-0" />
      {text}
    </span>
  );
}

function AboutCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="bg-neutral-900 p-5 rounded-2xl border border-neutral-850 hover:border-neutral-700 transition duration-150 text-left">
      <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-800 text-red-500 inline-block mb-3.5">
        {icon}
      </div>
      <h3 className="text-xs font-bold uppercase text-white tracking-widest font-mono mb-1">{title}</h3>
      <p className="text-gray-400 text-[11px] leading-normal font-light">{desc}</p>
    </div>
  );
}

function StepItem({ num, title, desc }: { num: string; title: string; desc: string }) {
  return (
    <div className="bg-neutral-900/40 border border-neutral-850/80 p-6 rounded-2xl flex flex-col justify-between hover:border-neutral-700 duration-150 transition">
      <div>
        <p className="text-red-500 font-mono font-black text-3xl mb-4 tracking-tight border-b border-neutral-800 pb-2">{num}</p>
        <h3 className="text-sm font-black uppercase text-white tracking-wider font-display mb-2">{title}</h3>
        <p className="text-gray-400 text-xs leading-relaxed font-light">{desc}</p>
      </div>
      <div className="mt-4 pt-2 flex items-center justify-between text-[10px] text-gray-500 font-mono">
        <span>Process Log</span>
        <span>Secure step</span>
      </div>
    </div>
  );
}
