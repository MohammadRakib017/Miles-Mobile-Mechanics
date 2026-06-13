import { useState, useMemo } from 'react';
import { servicesData } from '../data/servicesData';
import { Sparkles, Calendar, Calculator, Check, ArrowRight, CornerDownRight } from 'lucide-react';

export default function ServiceEstimator() {
  const [selectedCategory, setSelectedCategory] = useState<string>(servicesData[0].id);
  const [vehicleMake, setVehicleMake] = useState<string>('');
  const [vehicleModel, setVehicleModel] = useState<string>('');
  const [vehicleYear, setVehicleYear] = useState<string>('2018');
  const [customSymptomText, setCustomSymptomText] = useState<string>('');

  const activeService = useMemo(() => {
    return servicesData.find(s => s.id === selectedCategory) || servicesData[0];
  }, [selectedCategory]);

  const handleApplyEstimate = () => {
    // Populate form values globally by dispatching a custom event, or relying on standard document selector setters
    const nameInput = document.getElementById('form_make_model') as HTMLInputElement;
    const serviceSelect = document.getElementById('form_service_needed') as HTMLSelectElement;
    const messageTextarea = document.getElementById('form_message') as HTMLTextAreaElement;

    if (nameInput) {
      nameInput.value = `${vehicleYear} ${vehicleMake} ${vehicleModel}`.trim() || 'My Vehicle';
      nameInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (serviceSelect) {
      serviceSelect.value = activeService.title;
      serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (messageTextarea) {
      let symptomMsg = customSymptomText ? `\nSymptom noted: ${customSymptomText}` : '';
      messageTextarea.value = `Applied Estimate: On-Site ${activeService.title} for my ${vehicleYear || ''} ${vehicleMake || ''} ${vehicleModel || ''}.${symptomMsg}\nEstimated Pricing Range: ${activeService.priceRange}`;
      messageTextarea.dispatchEvent(new Event('input', { bubbles: true }));
    }

    // Scroll to the request form
    const formElement = document.getElementById('dispatch-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-neutral-900 border-b border-neutral-800" id="estimator">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-red-950/80 border border-red-500/30 px-3 py-1 rounded-full text-[11px] font-mono font-bold text-red-400 uppercase tracking-widest mb-3">
            <Calculator className="w-3 h-3" />
            <span>Interactive Auto Tool</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black uppercase text-white tracking-tight font-sans">
            Instant On-Site <span className="text-red-600 font-display">Repair Estimator</span>
          </h2>
          <p className="text-gray-400 mt-3 text-sm md:text-base font-light">
            No mystery pricing. Select a repair category or diagnostic alert below to preview honest local estimates. Apply the estimation directly to secure your mobile appointment.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block - Selection Panels (5 columns) */}
          <div className="lg:col-span-5 bg-neutral-950/80 border border-neutral-800/80 p-6 rounded-2xl flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-lg font-black uppercase tracking-wider text-white border-b border-neutral-800 pb-3 font-display">
                1. Vehicle & Service Details
              </h3>
              
              {/* Optional Vehicle inputs */}
              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-mono text-gray-400">Year</label>
                  <select 
                    value={vehicleYear} 
                    onChange={(e) => setVehicleYear(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-red-600"
                  >
                    {['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015', '2014', '2013', '2012', '2010', '2008', '2005', '2000'].map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-mono text-gray-400">Make</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Ford, Chevy" 
                    value={vehicleMake}
                    onChange={(e) => setVehicleMake(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded px-2.5 py-1.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-red-600"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-mono text-gray-400">Model</label>
                  <input 
                    type="text" 
                    placeholder="e.g. F-150, Tahoe" 
                    value={vehicleModel}
                    onChange={(e) => setVehicleModel(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded px-2.5 py-1.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-red-600"
                  />
                </div>
              </div>

              {/* Repair categories dropdown list */}
              <div className="space-y-2">
                <label className="block text-xs uppercase font-mono text-gray-300">Select Repair Category</label>
                <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-red-600">
                  {servicesData.map(service => (
                    <button
                      key={service.id}
                      onClick={() => setSelectedCategory(service.id)}
                      className={`w-full p-2.5 rounded-lg text-left text-xs transition duration-150 flex items-center justify-between border ${
                        selectedCategory === service.id
                          ? 'bg-red-950/40 border-red-600 text-white font-bold'
                          : 'bg-neutral-900/60 border-neutral-800/60 text-gray-400 hover:bg-neutral-900 hover:border-neutral-700 hover:text-gray-200'
                      }`}
                    >
                      <span>{service.title}</span>
                      {selectedCategory === service.id ? (
                        <Check className="w-3.5 h-3.5 text-red-500 stroke-[3]" />
                      ) : (
                        <span className="text-[10px] text-gray-500 font-mono">{service.priceRange.split(' ')[0]}</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom symptom comment */}
              <div className="space-y-1.5 pt-2">
                <label className="block text-xs uppercase font-mono text-gray-300">Any Specific Noise or Warning Light?</label>
                <textarea
                  placeholder="Describe squeaks, shaking, no-start alerts, code scanner readouts etc..."
                  rows={2}
                  value={customSymptomText}
                  onChange={(e) => setCustomSymptomText(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-red-600 resize-none"
                />
              </div>

            </div>

            <div className="mt-6 pt-4 border-t border-neutral-800 flex items-center justify-between text-[11px] font-mono text-gray-400">
              <span>*Prices exclude rare parts shipping</span>
              <span className="text-red-500 font-bold">On-Site Servicing is Active</span>
            </div>
          </div>

          {/* Right Block - Live Estimation Result output Card (7 columns) */}
          <div className="lg:col-span-7 bg-black border border-neutral-800/80 rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
            {/* Visual shine */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/5 blur-[50px] pointer-events-none rounded-full"></div>
            
            <div>
              {/* Card Title Header */}
              <div className="flex items-start justify-between border-b border-neutral-800 pb-4 mb-6">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-mono text-red-500 font-bold">Estimated Quote Summary</span>
                  <p className="text-xl md:text-2xl font-black uppercase text-white font-display mt-0.5">{activeService.title}</p>
                </div>
                <div className="bg-red-950/80 border border-red-500/20 text-red-400 text-xs font-mono font-bold px-3 py-1.5 rounded-lg flex items-center gap-1">
                  <Check className="w-3 h-3 text-red-500 stroke-[3]" />
                  <span>Transparent Estimate</span>
                </div>
              </div>

              {/* Estimate Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-neutral-900/40 border border-neutral-900 p-4 rounded-xl text-left">
                  <p className="text-[10px] uppercase font-mono text-gray-400">Estimated Price Range</p>
                  <p className="text-2xl md:text-3xl font-black text-white mt-1 font-display tracking-tight text-red-500">
                    {activeService.priceRange}
                  </p>
                  <p className="text-[10px] text-gray-500 mt-1">Includes mobile service call fee & on-site repair</p>
                </div>

                <div className="bg-neutral-900/40 border border-neutral-900 p-4 rounded-xl text-left">
                  <p className="text-[10px] uppercase font-mono text-gray-400">Typical Service Duration</p>
                  <p className="text-2xl md:text-3xl font-black text-white mt-1 font-display tracking-tight">
                    {activeService.duration}
                  </p>
                  <p className="text-[10px] text-gray-500 mt-1">Estimations depend on vehicle make & rusty bolts</p>
                </div>
              </div>

              {/* Detailed Breakdown */}
              <div className="space-y-4 text-left">
                <div>
                  <p className="text-xs uppercase font-mono text-gray-300 font-bold tracking-wider mb-1">What This Mobile Service Includes:</p>
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed">{activeService.fullDetails}</p>
                </div>

                {/* Common symptoms resolved */}
                {activeService.symptoms && activeService.symptoms.length > 0 && (
                  <div className="pt-2">
                    <p className="text-[11px] uppercase font-mono text-gray-400 font-bold mb-1.5 tracking-wider">Common symptoms repaired under this package:</p>
                    <div className="flex flex-wrap gap-2">
                      {activeService.symptoms.map((symptom, i) => (
                        <span key={i} className="bg-neutral-900 border border-neutral-800 text-gray-300 text-[10px] px-2.5 py-1 rounded flex items-center gap-1 font-sans">
                          <CornerDownRight className="w-2.5 h-2.5 text-red-500 shrink-0" />
                          {symptom}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action applying this estimate to Request Form */}
            <div className="mt-8 pt-6 border-t border-neutral-800 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="text-left">
                <p className="text-[11px] text-gray-400 font-mono">
                  Ready to book? Click apply to auto-populate the reservation dispatch form.
                </p>
              </div>

              <button
                onClick={handleApplyEstimate}
                className="bg-red-600 hover:bg-red-700 text-white text-xs uppercase font-black tracking-wide px-5 py-3 rounded-lg border border-red-500 shadow-md flex items-center gap-2 whitespace-nowrap self-stretch sm:self-auto justify-center transition-all hover:scale-105"
                id="apply_estimate_to_form_btn"
              >
                <span>Apply Estimate & Schedule Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
