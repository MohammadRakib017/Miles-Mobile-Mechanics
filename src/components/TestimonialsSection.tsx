import React, { useState, useEffect } from 'react';
import { Star, MessageSquareCode, Plus, CheckCircle2, User } from 'lucide-react';
import { Review } from '../types';

const initialReviews: Review[] = [
  {
    id: 'r-1',
    name: 'Sarah Jenkins',
    location: 'Hodgenville, KY',
    rating: 5,
    date: 'June 4, 2026',
    text: 'My alternator went out while visiting family in Hodgenville. Miles responded under 40 minutes, brought a new alternator and started changing it right on the street. Absolute lifesaver and a true expert.',
    serviceReceived: 'Starter & Alternator Repair'
  },
  {
    id: 'r-2',
    name: 'David Carter',
    location: 'Elizabethtown, KY',
    rating: 5,
    date: 'May 28, 2026',
    text: 'Miles Mobile Mechanics is our go-to now. He came directly to my workplace, diagnosed my grinding squealing brakes, and swapped the brake pads for a very reasonable flat rate. Honest pricing and saved me a tow fee.',
    serviceReceived: 'Brake Repair & Service'
  },
  {
    id: 'r-3',
    name: 'Melissa Vance',
    location: 'Buffalo, KY',
    rating: 5,
    date: 'May 15, 2026',
    text: 'Highly recommend! Very polite and professional technician. My SUV wouldn\'t crank in my garage. He tested the battery, replaced it instantly, and ran starter circuit sweeps in 30 minutes flat. Best mechanic experience.',
    serviceReceived: 'Battery Service & Replacement'
  }
];

export default function TestimonialsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [clientName, setClientName] = useState('');
  const [clientLocation, setClientLocation] = useState('Hodgenville, KY');
  const [clientRating, setClientRating] = useState(5);
  const [clientText, setClientText] = useState('');
  const [clientService, setClientService] = useState('Mobile Mechanic Service');
  const [showAddForm, setShowAddForm] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('miles_reviews');
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        setReviews(initialReviews);
      }
    } else {
      setReviews(initialReviews);
    }
  }, []);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientText) {
      alert('Please fill out your Name and Review text!');
      return;
    }

    const newReview: Review = {
      id: 'rev-' + Date.now(),
      name: clientName,
      location: clientLocation,
      rating: clientRating,
      date: 'Today',
      text: clientText,
      serviceReceived: clientService
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem('miles_reviews', JSON.stringify(updated));

    setClientName('');
    setClientText('');
    setReviewSuccess(true);
    setShowAddForm(false);

    setTimeout(() => {
      setReviewSuccess(false);
    }, 4000);
  };

  return (
    <section className="py-20 bg-black border-b border-neutral-905" id="testimonials">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header container */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="text-left max-w-2xl">
            <div className="inline-flex items-center gap-1.5 bg-red-950/80 border border-red-500/30 px-3 py-1 rounded-full text-[11px] font-mono font-bold text-red-400 uppercase tracking-widest mb-3">
              <Star className="w-3.5 h-3.5 text-red-500 fill-red-500" />
              <span>Customer Success</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black uppercase text-white tracking-tight font-display">
              Word On The Road: <span className="text-red-500 font-sans text-white decoration-red-600 underline decoration-wavy underline-offset-4">5-Star Feedback</span>
            </h2>
            <p className="text-gray-400 mt-2 text-sm md:text-base font-light">
              We take pride in transparent repairs and helpful, direct technician communication. Read verified stories from drivers who skipped the repair shop waiting rooms.
            </p>
          </div>

          <div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-neutral-900 hover:bg-neutral-800 text-white font-bold px-5 py-3 rounded-lg text-xs uppercase tracking-wider border border-neutral-800 transition flex items-center gap-2 whitespace-nowrap"
              id="write_review_toggle_btn"
            >
              <Plus className="w-4 h-4 text-red-500" />
              <span>Leave A Review</span>
            </button>
          </div>
        </div>

        {/* Success Alert Banner */}
        {reviewSuccess && (
          <div className="bg-emerald-950/60 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl p-4 mb-8 text-left flex items-center gap-2 max-w-md animate-fade-in" id="review_success_banner">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Thank you! Your feedback is appended and saved to your browser session.</span>
          </div>
        )}

        {/* Optional Interactive Review Submission Form */}
        {showAddForm && (
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 md:p-8 max-w-xl mx-auto mb-12 text-left animate-fade-in">
            <h3 className="text-lg font-black uppercase text-white tracking-wider border-b border-neutral-800 pb-3 mb-5 font-display">
              Share Your Mobile Service Experience
            </h3>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs uppercase font-mono text-gray-400">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Timothy Cooper"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-red-600 font-sans"
                    id="review_input_name"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs uppercase font-mono text-gray-400">Location (City)</label>
                  <select
                    value={clientLocation}
                    onChange={(e) => setClientLocation(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded px-2 py-2 text-xs text-white focus:outline-none focus:border-red-600"
                    id="review_input_location"
                  >
                    <option value="Hodgenville, KY">Hodgenville, KY</option>
                    <option value="Elizabethtown, KY">Elizabethtown, KY</option>
                    <option value="Buffalo, KY">Buffalo, KY</option>
                    <option value="Sonora, KY">Sonora, KY</option>
                    <option value="Upton, KY">Upton, KY</option>
                    <option value="Glendale, KY">Glendale, KY</option>
                    <option value="Other Kentucky Town">Other KY Town</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs uppercase font-mono text-gray-400">Rating (Stars)</label>
                  <select
                    value={clientRating}
                    onChange={(e) => setClientRating(Number(e.target.value))}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded px-2 py-2 text-xs text-white focus:outline-none focus:border-red-600 font-mono font-bold"
                    id="review_input_rating"
                  >
                    <option value="5">⭐⭐⭐⭐⭐ - Premium Professional</option>
                    <option value="4">⭐⭐⭐⭐ - Good & Prompt</option>
                    <option value="3">⭐⭐⭐ - Fair Experience</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-xs uppercase font-mono text-gray-400">Service Received</label>
                  <select
                    value={clientService}
                    onChange={(e) => setClientService(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded px-2 py-2 text-xs text-white focus:outline-none focus:border-red-600"
                    id="review_input_service"
                  >
                    <option value="Mobile Mechanic Service">Mobile Mechanic Service</option>
                    <option value="Vehicle Diagnostics">Vehicle Diagnostics</option>
                    <option value="Brake Repair & Service">Brake Repair & Service</option>
                    <option value="Battery Service & Replacement">Battery Service & Replacement</option>
                    <option value="Starter & Alternator Repair">Starter & Alternator Repair</option>
                    <option value="Roadside Assistance">Roadside Assistance</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs uppercase font-mono text-gray-400">Your Testimony *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Tell others about our dispatch times, convenient scheduling, honest pricing, and friendly mechanics."
                  value={clientText}
                  onChange={(e) => setClientText(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded p-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-red-600 resize-none font-sans"
                  id="review_input_text"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-widest py-3 rounded border border-red-500 transition-all"
                id="review_submit_btn"
              >
                Submit Verified Review
              </button>
            </form>
          </div>
        )}

        {/* Testimonials List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="bg-neutral-900 border border-neutral-800/80 p-6 rounded-2xl flex flex-col justify-between hover:border-neutral-700 transition duration-150"
              id={`review_item_${r.id}`}
            >
              <div>
                <div className="flex items-center gap-1.5 text-amber-500 mb-3" aria-label={`Rating: ${r.rating} stars`}>
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                  <span className="text-[10px] text-gray-400 font-mono ml-1">{r.date}</span>
                </div>

                <p className="text-gray-300 text-xs md:text-sm leading-relaxed italic">
                  "{r.text}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-800/80 flex items-center justify-between">
                <div>
                  <p className="font-bold text-white text-xs uppercase tracking-wider">{r.name}</p>
                  <p className="text-gray-400 text-[10px] font-mono mt-0.5">{r.location}</p>
                </div>
                <span className="bg-neutral-950 border border-neutral-800 text-gray-400 text-[9px] px-2 py-1 rounded font-mono uppercase">
                  {r.serviceReceived}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
