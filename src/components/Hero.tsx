import { Phone, Calendar, ShieldCheck, Star, MapPin, Sparkles } from 'lucide-react';

export default function Hero() {
  const scrollToRequestForm = () => {
    const element = document.getElementById('dispatch-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-gradient-to-b from-neutral-950 via-neutral-900 to-black text-white pt-32 pb-20 md:pt-40 md:pb-28 px-4 overflow-hidden border-b border-neutral-900" id="hero">
      {/* Visual Accent Ambient Lighting */}
      <div className="absolute top-1/2 left-3/4 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-red-600/10 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-80 h-80 bg-red-800/5 blur-[110px] rounded-full pointer-events-none"></div>

      {/* Grid Pattern overlays */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column Text branding and core message */}
        <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
          
          {/* Quick Announcement Pill */}
          <div className="inline-flex self-start items-center gap-2 bg-gradient-to-r from-red-950/80 to-neutral-900/90 border border-red-500/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-red-400 shadow-sm shadow-red-950/20">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Honest, Transparent & Diagnostic-First Repairs</span>
          </div>

          {/* Majestic Main Headline H1 */}
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.1] uppercase font-sans text-white">
            Professional <span className="text-red-600 font-display">Mobile</span> Mechanic Services At <span className="underline decoration-red-600 decoration-wavy underline-offset-4">Your Location</span>
          </h1>

          {/* Subheadline containing the detailed context */}
          <p className="text-gray-300 text-base md:text-xl leading-relaxed max-w-2xl font-light">
            Reliable automotive repairs, diagnostics, maintenance, and roadside assistance delivered directly to your home, workplace, or roadside throughout Hodgenville and surrounding Kentucky communities.
          </p>

          {/* Promotional visual counters */}
          <div className="grid grid-cols-3 gap-3 md:gap-6 pt-4 border-t border-neutral-800/80 pb-2">
            <div className="flex flex-col">
              <span className="text-red-500 font-black text-2xl md:text-3xl font-display leading-tight">30-45m</span>
              <span className="text-gray-400 text-[10px] md:text-xs uppercase font-mono tracking-wider">Avg Response Time</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-black text-2xl md:text-3xl font-display leading-tight">5-Star</span>
              <span className="text-gray-400 text-[10px] md:text-xs uppercase font-mono tracking-wider">Local Feedback</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-black text-2xl md:text-3xl font-display leading-tight">100%</span>
              <span className="text-gray-400 text-[10px] md:text-xs uppercase font-mono tracking-wider">On-Site Convenience</span>
            </div>
          </div>

          {/* Quick prominent CTAs with phone highlighted above the fold */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="tel:+12709890620"
              className="bg-red-600 hover:bg-red-700 hover:scale-[1.02] text-white py-4 px-8 rounded-lg font-black text-center tracking-wide shadow-lg shadow-red-900/35 transition-all flex items-center justify-center gap-3 border border-red-500 text-lg group"
              id="hero_call_now_cta"
            >
              <Phone className="w-5 h-5 fill-current animate-bounce" />
              <span>CALL NOW: +1 270-989-0620</span>
            </a>
            
            <button
              onClick={scrollToRequestForm}
              className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 py-4 px-7 rounded-lg font-bold text-center tracking-wide text-white transition-all flex items-center justify-center gap-2 text-md"
              id="hero_request_service_cta"
            >
              <Calendar className="w-5 h-5 text-red-500" />
              <span>Request Mobile Service</span>
            </button>
          </div>

          {/* Verification Badge lines */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-400 font-mono mt-2">
            <span className="flex items-center gap-1.5 leading-none">
              <ShieldCheck className="w-4 h-4 text-red-600" />
              Certified Tools & Equipment
            </span>
            <span className="flex items-center gap-1.5 leading-none">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              No Towing Required
            </span>
            <span className="flex items-center gap-1.5 leading-none">
              <MapPin className="w-4 h-4 text-red-600" />
              Serving Hodgenville & surrounding suburbs
            </span>
          </div>

        </div>

        {/* Right Column visual vehicle placeholder mockup and badge */}
        <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
          <div className="relative w-full max-w-sm sm:max-w-md bg-neutral-900/90 border border-neutral-800 rounded-2xl p-6 shadow-2xl overflow-hidden group">
            {/* Ambient inner red border */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-600/30 via-red-600 to-red-600/30"></div>
            
            {/* Service Truck graphic representation using visual components */}
            <div className="relative mb-6 rounded-lg overflow-hidden bg-neutral-950 border border-neutral-900 p-4 min-h-[220px] flex flex-col justify-between">
              
              {/* Badge */}
              <div className="flex items-center justify-between">
                <span className="bg-red-950 border border-red-500/40 text-red-400 text-[10px] font-mono uppercase px-2 py-0.5 rounded-full font-bold">
                  On-Site Fleet
                </span>
                <span className="text-gray-500 text-xs font-mono">KY #42748</span>
              </div>

              {/* Graphic container */}
              <div className="my-4 flex flex-col items-center justify-center space-y-3 relative z-10">
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-800 rounded-full blur opacity-30 animate-pulse"></div>
                  <div className="w-16 h-16 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center relative">
                    <span className="text-2xl">🚗</span>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm font-black uppercase text-white font-display">Miles On-The-Way Dispatch</p>
                  <p className="text-xs text-gray-400 font-mono">Fully stocked mechanical support truck</p>
                </div>
              </div>

              {/* Progress bar simulation */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                  <span>Routing to Hodgenville</span>
                  <span className="text-green-500">Live Dispatch Ready</span>
                </div>
                <div className="w-full bg-neutral-900 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-red-600 h-1.5 rounded-full w-4/5 animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Quick Pricing transparency estimator preview card */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase text-white tracking-widest font-mono border-b border-neutral-800 pb-2 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-ping"></span>
                ACTIVE ON-SITE DISPATCH
              </h3>
              
              <ul className="space-y-2.5 text-xs text-gray-300 font-sans">
                <li className="flex justify-between items-center bg-black/40 p-2.5 rounded border border-neutral-800/40">
                  <span className="font-medium">Diagnostic Inspection</span>
                  <span className="font-mono text-red-500 font-bold">$75 - $120</span>
                </li>
                <li className="flex justify-between items-center bg-black/40 p-2.5 rounded border border-neutral-800/40">
                  <span className="font-medium">Brake Pad Swap (On-Site)</span>
                  <span className="font-mono text-red-500 font-bold">$120+</span>
                </li>
                <li className="flex justify-between items-center bg-black/40 p-2.5 rounded border border-neutral-800/40">
                  <span className="font-medium">Emergency No-Start Jump</span>
                  <span className="font-mono text-red-500 font-bold">$65+</span>
                </li>
              </ul>

              <div className="text-center pt-2">
                <p className="text-[10px] text-gray-400 font-mono">
                  *Estimate custom fixes instantly below using our live estimator
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
