import { Phone, Mail, MapPin, Facebook, Shield, Wrench, Clock } from 'lucide-react';

export default function Footer() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "name": "Miles Mobile Mechanics",
    "image": "https://picsum.photos/seed/miles/800/600",
    "@id": "https://www.facebook.com/profile.php?id=61572979155833",
    "url": "https://www.facebook.com/profile.php?id=61572979155833",
    "telephone": "+12709890620",
    "email": "timworks9280@gmail.com",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Serving Hodgenville and surrounding areas",
      "addressLocality": "Hodgenville",
      "addressRegion": "KY",
      "postalCode": "42748",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 37.5701,
      "longitude": -85.7383
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "07:00",
        "closes": "19:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:00",
        "closes": "17:00"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61572979155833"
    ]
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-gray-400 border-t border-neutral-900 pt-16 pb-8 text-left" id="footer">
      
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
        
        {/* Brand Section (4 columns) */}
        <div className="md:col-span-4 space-y-4">
          <button onClick={handleScrollToTop} className="flex items-center gap-2 text-left group">
            <div className="bg-red-600 p-1.5 rounded text-white">
              <Wrench className="w-5 h-5" />
            </div>
            <span className="text-white font-black uppercase text-md tracking-wider font-display">
              Miles <span className="text-red-500">Mobile</span> Mechanics
            </span>
          </button>
          
          <p className="text-xs text-gray-500 leading-relaxed font-sans">
            A trusted mobile auto repair service serving Hodgenville, Kentucky, and surrounding areas. We emphasize convenience, swift roadside diagnostics, master mechanics, and transparent pricing.
          </p>

          <p className="text-xs text-gray-500 font-mono">
            Hodgenville, Kentucky 42748
          </p>

          {/* Social Icons */}
          <div className="flex gap-3 pt-2">
            <a
              href="https://www.facebook.com/profile.php?id=61572979155833"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with Miles Mobile Mechanics on Facebook"
              className="bg-neutral-900 hover:bg-red-600 text-gray-400 hover:text-white p-2.5 rounded transition"
              id="footer_facebook_social_link"
            >
              <Facebook className="w-4 h-4 fill-current" />
            </a>
          </div>
        </div>

        {/* Contact info (4 columns) */}
        <div className="md:col-span-4 space-y-4" id="footer_contact_info_block">
          <p className="text-white font-bold text-xs uppercase tracking-widest font-mono border-b border-neutral-900 pb-2">
            Local Contact Channels
          </p>

          <ul className="space-y-3.5 text-xs">
            <li>
              <a
                href="tel:+12709890620"
                className="flex items-center gap-2.5 text-gray-400 hover:text-white group"
                id="footer_phone_cta"
              >
                <div className="bg-neutral-900 group-hover:bg-red-950 p-2 rounded text-red-500">
                  <Phone className="w-3.5 h-3.5 text-red-500 fill-current" />
                </div>
                <div>
                  <p className="font-mono text-white font-bold group-hover:text-red-500 text-[13px]">+1 270-989-0620</p>
                  <p className="text-[10px] text-gray-500 font-mono">Click to Call Directly</p>
                </div>
              </a>
            </li>

            <li>
              <a
                href="mailto:timworks9280@gmail.com"
                className="flex items-center gap-2.5 text-gray-400 hover:text-white group"
                id="footer_email_cta"
              >
                <div className="bg-neutral-900 group-hover:bg-red-950 p-2 rounded text-red-500">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="text-white font-mono text-[13px] group-hover:text-red-500 font-bold truncate">timworks9280@gmail.com</p>
                  <p className="text-[10px] text-gray-500 font-mono">Click to Email Mechanics</p>
                </div>
              </a>
            </li>

            <li className="flex items-center gap-2.5">
              <div className="bg-neutral-900 p-2 rounded text-red-500">
                <MapPin className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="text-white font-bold font-sans">Hodgenville, Kentucky</p>
                <p className="text-[10px] text-gray-500 font-mono">KY 42748, United States</p>
              </div>
            </li>
          </ul>
        </div>

        {/* SEO Information & Hours (4 columns) */}
        <div className="md:col-span-4 space-y-4">
          <p className="text-white font-bold text-xs uppercase tracking-widest font-mono border-b border-neutral-900 pb-2">
            Coverage Hours
          </p>

          <ul className="space-y-2 text-xs">
            <li className="flex justify-between font-mono bg-neutral-950 p-2 border border-neutral-900 rounded">
              <span>Monday - Friday</span>
              <span className="text-red-500 font-bold">7:00 AM - 7:00 PM</span>
            </li>
            <li className="flex justify-between font-mono bg-neutral-950 p-2 border border-neutral-900 rounded">
              <span>Saturday</span>
              <span className="text-red-500 font-bold">8:00 AM - 5:00 PM</span>
            </li>
            <li className="flex justify-between font-mono bg-neutral-950 p-2 border border-neutral-900 rounded">
              <span>Sunday</span>
              <span className="text-gray-500">Emergency Call Only</span>
            </li>
          </ul>

          <div className="pt-2 text-left">
            <div className="flex items-center gap-1.5 text-[10px] uppercase font-mono text-gray-500">
              <Shield className="w-3.5 h-3.5 text-red-600" />
              <span>Full-Service Mobile Guarantee</span>
            </div>
          </div>
        </div>

      </div>

      {/* Primary keywords indexing block quietly for SEO crawlers (complies to checklist) */}
      <div className="max-w-7xl mx-auto px-4 border-t border-neutral-900/60 pt-6 pb-2 text-left">
        <p className="text-[10px] text-gray-600 uppercase font-mono tracking-widest mb-2 font-bold select-none">
          Hodgenville Auto Service Keywords
        </p>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[9px] text-gray-600 font-sans font-medium hover:text-gray-500 select-none pb-4">
          <span>Mobile Mechanic Hodgenville KY</span> • 
          <span>Mobile Auto Repair Hodgenville</span> • 
          <span>Mobile Brake Repair Kentucky</span> • 
          <span>Mobile Battery Replacement</span> • 
          <span>Roadside Assistance Hodgenville</span> • 
          <span>Mobile Diagnostics Service</span> • 
          <span>Mobile Mechanic Near Me</span> • 
          <span>Starter and Alternator Repair</span> • 
          <span>On-Site Auto Repair Kentucky</span>
        </div>
      </div>

      {/* Copy elements */}
      <div className="max-w-7xl mx-auto px-4 border-t border-neutral-950 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-600">
        <p>© {new Date().getFullYear()} Miles Mobile Mechanics. All Rights Reserved. serving Hodgenville, Elizabethtown, Buffalo and suburbs.</p>
        <p className="mt-2 md:mt-0 font-mono">Designed for ultimate convenience.</p>
      </div>

    </footer>
  );
}
