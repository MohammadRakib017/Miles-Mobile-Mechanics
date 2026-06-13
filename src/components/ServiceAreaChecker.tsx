import React, { useState } from 'react';
import { MapPin, Search, CheckCircle, Navigation, AlertTriangle } from 'lucide-react';
import { ServiceArea } from '../types';

export const serviceAreas: ServiceArea[] = [
  { name: 'Hodgenville', distanceMiles: 0, dispatchTimeMin: 20, featured: true, zipCodes: ['42748'] },
  { name: 'Elizabethtown', distanceMiles: 12, dispatchTimeMin: 35, featured: true, zipCodes: ['42701', '42702'] },
  { name: 'LaRue County', distanceMiles: 8, dispatchTimeMin: 30, featured: true, zipCodes: ['42748', '42718', '42757'] },
  { name: 'Sonora', distanceMiles: 14, dispatchTimeMin: 40, featured: false, zipCodes: ['42776'] },
  { name: 'Upton', distanceMiles: 16, dispatchTimeMin: 45, featured: false, zipCodes: ['42784'] },
  { name: 'Glendale', distanceMiles: 13, dispatchTimeMin: 38, featured: false, zipCodes: ['42740'] },
  { name: 'Buffalo', distanceMiles: 6, dispatchTimeMin: 25, featured: true, zipCodes: ['42716'] }
];

export default function ServiceAreaChecker() {
  const [searchQuery, setSearchQuery] = useState('');
  const [lookupResult, setLookupResult] = useState<{
    status: 'covered' | 'custom' | null;
    areaName?: string;
    miles?: number;
    minutes?: number;
    message?: string;
  }>({ status: null });

  const [selectedMapNode, setSelectedMapNode] = useState<string>('Hodgenville');

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    // Check by name or zip
    const matched = serviceAreas.find(
      area => area.name.toLowerCase() === query || area.zipCodes.includes(query)
    );

    if (matched) {
      setLookupResult({
        status: 'covered',
        areaName: matched.name,
        miles: matched.distanceMiles,
        minutes: matched.dispatchTimeMin,
        message: `Excellent! ${matched.name} is fully inside our priority mobile dispatch zone.`
      });
      setSelectedMapNode(matched.name);
    } else {
      // Check for common close locations or generic kentucky
      if (query.includes('kentucky') || query.includes('ky') || query.length >= 3) {
        setLookupResult({
          status: 'custom',
          areaName: 'Custom Kentucky Dispatch Zone',
          message: `We regularily service surrounding areas in Larue and Hardin counties. Please submit a request or call us to confirm fast mobile dispatcher routing to your coordinate.`
        });
      } else {
        setLookupResult({
          status: 'custom',
          areaName: 'Extended Route',
          message: 'That location appears slightly outside our main service zones, but we often make exceptions! Contact us at +1 270-989-0620 to confirm scheduling.'
        });
      }
    }
  };

  const activeMapArea = serviceAreas.find(a => a.name === selectedMapNode) || serviceAreas[0];

  return (
    <section className="py-20 bg-neutral-950 border-b border-neutral-900" id="service-areas">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-red-950/80 border border-red-500/30 px-3 py-1 rounded-full text-[11px] font-mono font-bold text-red-400 uppercase tracking-widest mb-3">
            <Navigation className="w-3 h-3 text-red-500" />
            <span>Kentucky Service Footprint</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black uppercase text-white tracking-tight font-display">
            Our Interactive <span className="text-red-600 font-sans text-white underline decoration-red-600 decoration-4">Service Area Map</span>
          </h2>
          <p className="text-gray-400 mt-3 text-sm md:text-base font-light">
            We operate out of Hodgenville, KY, and haul our mobile shop directly to vehicles parked in driveways and roadsides across several Kentucky suburbs. Enter your ZIP code to verify instant coverage.
          </p>
        </div>

        {/* Layout split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Interactive lookup tool (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-neutral-900/60 border border-neutral-800/80 p-6 md:p-8 rounded-2xl">
            <div>
              <h3 className="text-lg font-black uppercase text-white tracking-wider border-b border-neutral-800 pb-3 flex items-center gap-2 font-display">
                <Search className="w-4 h-4 text-red-500" />
                Coverage Checker
              </h3>
              
              <p className="text-gray-400 text-xs md:text-sm mt-3 leading-relaxed">
                Enter your Kentucky zip code (e.g. <strong>42748</strong>, <strong>42701</strong>) or city name to immediately verify dispatcher routing options or expected driving times.
              </p>

              {/* Form Input */}
              <form onSubmit={handleLookup} className="mt-5 space-y-3">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Enter City Name or ZIP Code"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg pl-3 pr-10 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-600 font-mono"
                    id="service_coverage_checker_input"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-2 bg-red-600 hover:bg-red-700 text-white p-2 rounded-md transition"
                    aria-label="Search area coverage"
                    id="service_coverage_search_btn"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* Result output display */}
              {lookupResult.status && (
                <div className="mt-6 animate-fade-in">
                  {lookupResult.status === 'covered' ? (
                    <div className="bg-emerald-950/40 border border-emerald-500/20 rounded-xl p-4 text-left">
                      <div className="flex items-center gap-2 mb-2 text-emerald-400 font-bold text-xs uppercase tracking-widest">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>🟢 Fully Covered Priority Zone</span>
                      </div>
                      <p className="text-sm font-bold text-white uppercase">{lookupResult.areaName}</p>
                      <p className="text-xs text-gray-300 mt-1 leading-relaxed">{lookupResult.message}</p>
                      
                      {/* Speed specs */}
                      <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-emerald-950">
                        <div>
                          <span className="text-[10px] uppercase font-mono text-gray-500">Dispatch Time</span>
                          <p className="text-sm font-mono text-emerald-400 font-black">~{lookupResult.minutes} - 45 Mins</p>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-mono text-gray-500">Direct Distance</span>
                          <p className="text-sm font-mono text-white font-black">{lookupResult.miles === 0 ? 'Local Center' : `${lookupResult.miles} Miles`}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-amber-950/40 border border-amber-500/20 rounded-xl p-4 text-left">
                      <div className="flex items-center gap-2 mb-2 text-amber-400 font-bold text-xs uppercase tracking-widest">
                        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>🟡 Contact for custom route</span>
                      </div>
                      <p className="text-sm font-bold text-white uppercase">{lookupResult.areaName}</p>
                      <p className="text-xs text-gray-300 mt-1 leading-relaxed">{lookupResult.message}</p>
                      <p className="text-[11px] text-amber-300 font-mono mt-3">
                        Call +1 270-989-0620 and we will try our best to accommodate your repair!
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Serviced Cities List */}
              <div className="mt-8">
                <p className="text-[11px] uppercase font-mono text-gray-400 font-bold mb-3 tracking-widest">Priority Serviced Communities:</p>
                <div className="grid grid-cols-2 gap-2 text-left">
                  {serviceAreas.map(area => (
                    <button
                      key={area.name}
                      onClick={() => {
                        setSelectedMapNode(area.name);
                        setLookupResult({
                          status: 'covered',
                          areaName: area.name,
                          miles: area.distanceMiles,
                          minutes: area.dispatchTimeMin,
                          message: `Selected ${area.name} directly from the checklist.`
                        });
                      }}
                      className={`text-xs px-3 py-2 rounded-lg border text-left transition flex items-center justify-between ${
                        selectedMapNode === area.name
                          ? 'bg-red-950/30 border-red-600 text-white font-bold'
                          : 'bg-neutral-950/60 border-neutral-800 text-gray-400 hover:border-neutral-700 hover:text-gray-200'
                      }`}
                    >
                      <span>{area.name}</span>
                      <span className="text-[9px] text-red-500 font-mono">~{area.dispatchTimeMin}m</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-neutral-800 text-left text-[11px] text-gray-500 font-mono">
              <p>📍 Operating Address: Hodgenville, KY 42748 • Supporting standard driveways and roadside lanes throughout LaRue and immediate Hardin counties.</p>
            </div>
          </div>

          {/* Majestic Interactive Coverage Map SVG (7 columns) */}
          <div className="lg:col-span-7 bg-black border border-neutral-800/80 rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
            {/* Visual shine overlay */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-600/5 blur-[80px] rounded-full pointer-events-none"></div>

            <div className="text-left mb-4">
              <h4 className="text-xs uppercase font-mono text-red-500 font-bold">Local Kentucky Dispatch Footprint</h4>
              <p className="text-md font-bold text-white uppercase mt-0.5">Interactive Dispatch Matrix</p>
              <p className="text-xs text-gray-400 mt-1">Concentric rings indicate distance from our local center in Hodgenville.</p>
            </div>

            {/* Custom stylized SVG Kentucky map showing circular concentric travel ranges */}
            <div className="relative w-full aspect-video min-h-[250px] md:min-h-[320px] bg-neutral-950 rounded-xl border border-neutral-900 flex items-center justify-center p-4">
              
              {/* Concentric waves illustrating GPS coverage */}
              <div className="absolute w-[280px] h-[280px] border border-red-600/5 rounded-full animate-ping pointer-events-none"></div>
              <div className="absolute w-[200px] h-[200px] border border-red-600/10 rounded-full pointer-events-none"></div>
              <div className="absolute w-[120px] h-[120px] border border-red-600/15 rounded-full pointer-events-none"></div>
              <div className="absolute w-[50px] h-[50px] border border-red-600/25 rounded-full pointer-events-none"></div>

              {/* Geographic nodes represented inside visual layout */}
              <div className="relative w-full h-full">
                
                {/* Center Node - Hodgenville */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <button
                    onClick={() => {
                      setSelectedMapNode('Hodgenville');
                      setLookupResult({
                        status: 'covered',
                        areaName: 'Hodgenville',
                        miles: 0,
                        minutes: 20,
                        message: 'This is our core local headquarters. Ultra-rapid dispatch response.'
                      });
                    }}
                    className="flex flex-col items-center group/node"
                  >
                    <div className="w-5 h-5 bg-red-600 border-2 border-white rounded-full flex items-center justify-center shadow-lg relative">
                      <div className="absolute -inset-1.5 bg-red-600 rounded-full animate-pulse opacity-40"></div>
                      <MapPin className="w-3 h-3 text-white fill-current" />
                    </div>
                    <span className="text-[10px] uppercase font-mono font-bold text-white bg-red-950/90 border border-red-500 px-1.5 py-0.5 rounded shadow mt-1">
                      Hodgenville Center
                    </span>
                  </button>
                </div>

                {/* Elizabethtown - Northwest */}
                <div className="absolute top-[20%] left-[30%] z-10">
                  <button
                    onClick={() => {
                      setSelectedMapNode('Elizabethtown');
                      setLookupResult({
                        status: 'covered',
                        areaName: 'Elizabethtown',
                        miles: 12,
                        minutes: 35,
                        message: 'Frequent daily routes to Elizabethtown home garage spots.'
                      });
                    }}
                    className="flex flex-col items-center group/node"
                  >
                    <div className={`w-3.5 h-3.5 rounded-full border-2 transition ${
                      selectedMapNode === 'Elizabethtown' ? 'bg-red-500 border-white scale-125' : 'bg-neutral-800 border-neutral-600 hover:bg-gray-300'
                    }`}></div>
                    <span className="text-[9px] font-mono font-bold text-gray-400 mt-1">Elizabethtown</span>
                  </button>
                </div>

                {/* Buffalo - Southeast */}
                <div className="absolute top-[75%] left-[55%] z-10">
                  <button
                    onClick={() => {
                      setSelectedMapNode('Buffalo');
                      setLookupResult({
                        status: 'covered',
                        areaName: 'Buffalo',
                        miles: 6,
                        minutes: 25,
                        message: 'Buffalo is right next door. Rapid dispatch response.'
                      });
                    }}
                    className="flex flex-col items-center group/node"
                  >
                    <div className={`w-3.5 h-3.5 rounded-full border-2 transition ${
                      selectedMapNode === 'Buffalo' ? 'bg-red-500 border-white scale-125' : 'bg-neutral-800 border-neutral-600 hover:bg-gray-300'
                    }`}></div>
                    <span className="text-[9px] font-mono font-bold text-gray-400 mt-1">Buffalo</span>
                  </button>
                </div>

                {/* Sonora - Southwest */}
                <div className="absolute top-[65%] left-[25%] z-10">
                  <button
                    onClick={() => {
                      setSelectedMapNode('Sonora');
                      setLookupResult({
                        status: 'covered',
                        areaName: 'Sonora',
                        miles: 14,
                        minutes: 40,
                        message: 'Regular routes along the I-65 corridor to Sonora.'
                      });
                    }}
                    className="flex flex-col items-center group/node"
                  >
                    <div className={`w-3.5 h-3.5 rounded-full border-2 transition ${
                      selectedMapNode === 'Sonora' ? 'bg-red-500 border-white scale-125' : 'bg-neutral-800 border-neutral-600 hover:bg-gray-300'
                    }`}></div>
                    <span className="text-[9px] font-mono font-bold text-gray-400 mt-1">Sonora</span>
                  </button>
                </div>

                {/* Upton - South */}
                <div className="absolute top-[80%] left-[38%] z-10">
                  <button
                    onClick={() => {
                      setSelectedMapNode('Upton');
                      setLookupResult({
                        status: 'covered',
                        areaName: 'Upton',
                        miles: 16,
                        minutes: 45,
                        message: 'Upton local diagnostics and starter repairs available daily.'
                      });
                    }}
                    className="flex flex-col items-center group/node"
                  >
                    <div className={`w-3.5 h-3.5 rounded-full border-2 transition ${
                      selectedMapNode === 'Upton' ? 'bg-red-500 border-white scale-125' : 'bg-neutral-800 border-neutral-600 hover:bg-gray-300'
                    }`}></div>
                    <span className="text-[9px] font-mono font-bold text-gray-400 mt-1">Upton</span>
                  </button>
                </div>

                {/* Glendale - West */}
                <div className="absolute top-[40%] left-[20%] z-10">
                  <button
                    onClick={() => {
                      setSelectedMapNode('Glendale');
                      setLookupResult({
                        status: 'covered',
                        areaName: 'Glendale',
                        miles: 13,
                        minutes: 38,
                        message: 'Fully supported Glendale roadside and residential driveway mechanic service.'
                      });
                    }}
                    className="flex flex-col items-center group/node"
                  >
                    <div className={`w-3.5 h-3.5 rounded-full border-2 transition ${
                      selectedMapNode === 'Glendale' ? 'bg-red-500 border-white scale-125' : 'bg-neutral-800 border-neutral-600 hover:bg-gray-300'
                    }`}></div>
                    <span className="text-[9px] font-mono font-bold text-gray-400 mt-1">Glendale</span>
                  </button>
                </div>

                {/* LaRue County Wide Indicator */}
                <div className="absolute top-[30%] left-[70%] z-10">
                  <button
                    onClick={() => {
                      setSelectedMapNode('LaRue County');
                      setLookupResult({
                        status: 'covered',
                        areaName: 'LaRue County',
                        miles: 8,
                        minutes: 30,
                        message: 'Larue county wide mechanical road response coverage is active.'
                      });
                    }}
                    className="flex flex-col items-center group/node"
                  >
                    <div className={`w-3.5 h-3.5 rounded-full border-2 transition ${
                      selectedMapNode === 'LaRue County' ? 'bg-red-500 border-white scale-125' : 'bg-neutral-800 border-neutral-600 hover:bg-gray-300'
                    }`}></div>
                    <span className="text-[9px] font-mono font-bold text-gray-400 mt-1">LaRue County Wide</span>
                  </button>
                </div>

              </div>

            </div>

            {/* Quick stats on active node selection */}
            <div className="mt-4 bg-neutral-900 border border-neutral-800/80 rounded-xl p-4 text-left grid grid-cols-3 gap-2 items-center">
              <div>
                <p className="text-[10px] uppercase font-mono text-gray-500">Selected Node</p>
                <p className="text-sm font-bold text-white uppercase mt-0.5 truncate">{activeMapArea.name}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-mono text-gray-500">Dispatch Speed</p>
                <p className="text-sm font-mono text-red-500 font-bold mt-0.5">~{activeMapArea.dispatchTimeMin} Mins</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase font-mono text-gray-400">Zip Codes</p>
                <span className="inline-block bg-neutral-950 border border-neutral-800 text-gray-400 text-[10px] px-1.5 py-0.5 rounded font-mono mt-0.5">
                  {activeMapArea.zipCodes.join(', ')}
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
