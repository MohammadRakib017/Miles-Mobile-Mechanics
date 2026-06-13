import React, { useState, useEffect } from 'react';
import { Phone, CheckCircle, Send, Plus, MapPin, ClipboardList, Trash2, Clock } from 'lucide-react';
import { BookingSubmission } from '../types';

export default function RequestForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [service, setService] = useState('Mobile Mechanic Service');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  // Load saved bookings from localStorage to showcase real system persistence
  const [bookings, setBookings] = useState<BookingSubmission[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('miles_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing saved bookings');
      }
    }
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !vehicle || !location) {
      alert('Please fill out all required fields marked with *');
      return;
    }

    setIsSubmitting(true);

    // Simulate an actual secure API submission
    setTimeout(() => {
      const newBooking: BookingSubmission = {
        id: 'dispatch-' + Math.floor(Math.random() * 90000 + 10000),
        name,
        phone,
        email,
        vehicleMakeModel: vehicle,
        serviceNeeded: service,
        currentLocation: location,
        message,
        submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'dispatched' // Instantly dispatched for extreme client satisfaction!
      };

      const updated = [newBooking, ...bookings];
      setBookings(updated);
      localStorage.setItem('miles_bookings', JSON.stringify(updated));

      // Reset form fields
      setName('');
      setPhone('');
      setEmail('');
      setVehicle('');
      setLocation('');
      setMessage('');
      setIsSubmitting(false);
      setSubmitSuccess(true);

      // Dismiss success alert in 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1200);
  };

  const handleDeleteBooking = (id: string) => {
    const filtered = bookings.filter(b => b.id !== id);
    setBookings(filtered);
    localStorage.setItem('miles_bookings', JSON.stringify(filtered));
  };

  return (
    <section className="py-20 bg-neutral-900 border-b border-neutral-800" id="dispatch-form">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column Information regarding booking (5 columns) */}
          <div className="lg:col-span-5 text-left lg:sticky lg:top-28 space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-red-950/80 border border-red-500/30 px-3 py-1 rounded-full text-[11px] font-mono font-bold text-red-100 uppercase tracking-widest">
              <ClipboardList className="w-3.5 h-3.5 text-red-500" />
              <span>Priority Dispatch Center</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-black uppercase text-white tracking-tight font-display">
              Request Your <span className="text-red-500 font-sans text-white underline decoration-red-600">Mobile Mechanic</span>
            </h2>

            <p className="text-gray-300 text-sm md:text-base leading-relaxed font-light">
              Submit your vehicle problems, make, model, and current parking coordinates. Our on-call mechanic will evaluate, prepare the correct mechanical tools and diagnostic hardware, and head straight to your home, office, or roadside coordinate.
            </p>

            <div className="space-y-4 pt-3">
              <div className="flex gap-3 items-start bg-black/40 border border-neutral-800 p-4 rounded-xl">
                <span className="bg-red-600/10 text-red-500 p-2.5 rounded-lg border border-red-500/20 font-bold font-mono">
                  01
                </span>
                <div>
                  <p className="text-xs font-black uppercase text-white tracking-wider font-display">Zero Towing Fees</p>
                  <p className="text-xs text-gray-400 mt-1">Skip paying $150+ for a tow truck. We come to your static location instead.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start bg-black/40 border border-neutral-800 p-4 rounded-xl">
                <span className="bg-red-600/10 text-red-500 p-2.5 rounded-lg border border-red-500/20 font-bold font-mono">
                  02
                </span>
                <div>
                  <p className="text-xs font-black uppercase text-white tracking-wider font-display">Symptom Assessment First</p>
                  <p className="text-xs text-gray-400 mt-1">We run a diagnostics sweep on arrival and explain options before touching a bolt.</p>
                </div>
              </div>
            </div>

            {/* Showcase Active Saved Bookings tracker ledger */}
            {bookings.length > 0 && (
              <div className="bg-neutral-950 border border-neutral-800/80 rounded-2xl p-5 mt-6 space-y-4">
                <p className="text-[10px] uppercase font-mono text-red-500 font-bold tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
                  Your Saved On-Site Requests ({bookings.length})
                </p>

                <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                  {bookings.map((b) => (
                    <div key={b.id} className="bg-black border border-neutral-800 p-3.5 rounded-xl text-xs relative group/item">
                      <button
                        onClick={() => handleDeleteBooking(b.id)}
                        className="absolute right-2 top-2 text-gray-500 hover:text-red-500 p-1 rounded transition duration-150"
                        title="Delete record from your visual device"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="bg-green-950/80 text-green-400 border border-green-500/20 text-[9px] font-mono px-1.5 py-0.5 rounded font-black uppercase">
                          {b.status}
                        </span>
                        <span className="text-gray-500 font-mono text-[9px] flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Requested at {b.submittedAt}
                        </span>
                      </div>

                      <p className="font-bold text-white text-sm uppercase">{b.vehicleMakeModel}</p>
                      <p className="text-gray-400 font-mono text-[10px] mt-0.5">{b.serviceNeeded}</p>

                      <p className="text-[10px] text-gray-400 mt-2 flex items-center gap-1.5 leading-none">
                        <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                        Loc: {b.currentLocation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Column booking dispatch input elements (7 columns) */}
          <div className="lg:col-span-7 bg-black border border-neutral-800/80 p-6 md:p-8 rounded-2xl text-left relative overflow-hidden">
            {/* Visual shine */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 blur-[40px] rounded-full pointer-events-none"></div>

            <p className="text-xs uppercase font-mono text-gray-400 mb-2">Scheduling and Quote Submission</p>
            <h3 className="text-xl md:text-2xl font-black uppercase text-white tracking-widest font-display border-b border-neutral-800 pb-4 mb-6">
              Online Request Portal
            </h3>

            {/* Success flash notifications */}
            {submitSuccess && (
              <div className="bg-emerald-950/60 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl p-4 mb-6 flex items-start gap-2.5 animate-fade-in text-left">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Mobile Service Request Logged Successfully!</p>
                  <p className="text-gray-300 mt-0.5">Your request is persisted under "Your Saved On-Site Requests". Our lead mechanic will coordinate the truck response. For emergency no-start help or instant dispatch status, please call directly at +1 270-989-0620.</p>
                </div>
              </div>
            )}

            {/* Booking Form elements */}
            <form onSubmit={handleFormSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs uppercase font-mono text-gray-400">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Timothy Cooper"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600 font-sans"
                    id="form_client_name"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="block text-xs uppercase font-mono text-gray-400">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +1 270-989-0620"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600 font-mono"
                    id="form_client_phone"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs uppercase font-mono text-gray-400">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. customer@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600 font-sans"
                    id="form_client_email"
                  />
                </div>

                <div className="space-y-1" id="vehicle_model_form_block">
                  <label className="block text-xs uppercase font-mono text-gray-400">Vehicle Make & Model *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 2017 Chevy Silverado 1500"
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600 font-sans"
                    id="form_make_model"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs uppercase font-mono text-gray-400">Service Category Needed *</label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600"
                    id="form_service_needed"
                  >
                    <option value="Mobile Mechanic Service">Mobile Mechanic Service</option>
                    <option value="Vehicle Diagnostics">Vehicle Diagnostics</option>
                    <option value="Brake Repair & Service">Brake Repair & Service</option>
                    <option value="Battery Service & Replacement">Battery Service & Replacement</option>
                    <option value="Starter & Alternator Repair">Starter & Alternator Repair</option>
                    <option value="Oil & Filter Changes">Oil & Filter Changes</option>
                    <option value="Suspension Repair & Steering">Suspension Repair & Steering</option>
                    <option value="Cooling System Repair & Flushing">Cooling System Repair & Flushing</option>
                    <option value="Preventive Tune-Ups">Preventive Tune-Ups</option>
                    <option value="Roadside Assistance">Roadside Assistance</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs uppercase font-mono text-gray-400">Current Location / Address *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. My home in Elizabethtown, or Mile Marker I-65"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600 font-sans"
                    id="form_client_location"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs uppercase font-mono text-gray-400">Describe symptoms or repairs needed (Specify if you used Estimator)</label>
                <textarea
                  rows={3}
                  placeholder="Tell us what noise the brakes are making, if the vehicle cranks, or if there is smoke/fluid. Mention ideal schedule times."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-red-600 resize-none font-sans"
                  id="form_message"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-red-600 hover:bg-red-700 disabled:bg-neutral-800 text-white font-black text-sm uppercase tracking-widest py-4 rounded-lg shadow-lg border border-red-500 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 group"
                  id="form_submit_request_button"
                >
                  <Send className="w-4 h-4 font-black" />
                  <span>{isSubmitting ? 'Evaluating details...' : 'Request Mobile Service'}</span>
                </button>
              </div>

            </form>

            {/* Quick emergency recall option */}
            <div className="mt-6 pt-4 border-t border-neutral-800 flex flex-col md:flex-row gap-4 items-center justify-between">
              <span className="text-[10px] text-gray-400 font-mono">
                📞 Emergency breakdown? Do not wait for online schedule approval—call immediately!
              </span>

              <a
                href="tel:+12709890620"
                className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white text-[11px] font-bold px-4 py-2.5 rounded-lg flex items-center gap-1.5 transition leading-none whitespace-nowrap self-stretch md:self-auto text-center justify-center"
                id="form_call_lead_mechanic_direct"
              >
                <Phone className="w-3.5 h-3.5 text-red-500 fill-current" />
                +1 270-989-0620
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
