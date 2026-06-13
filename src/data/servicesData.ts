import { ServiceItem } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: 'mobile-mechanic',
    title: 'Mobile Mechanic Service',
    description: 'Complete general automotive repair and maintenance delivered right to your location.',
    fullDetails: 'No need to tow your vehicle to a traditional repair shop. We handle mechanical repairs, belt and hose replacements, fuel system fixes, and minor adjustments right in your driveway or workplace parking spot. Complete on-site convenience with professional master tech standards.',
    iconName: 'Wrench',
    priceRange: '$85 - $250+',
    duration: '1 - 3 Hours',
    symptoms: ['Squealing belt', 'Fuel leak', 'Engine misfire', 'Running rough', 'Fluid leaks under car']
  },
  {
    id: 'diagnostics',
    title: 'Vehicle Diagnostics',
    description: 'Advanced computer troubleshooting and direct scanning for check engine lights and electrical faults.',
    fullDetails: 'We use premium, dealer-level diagnostic scanners to connect to your vehicle\'s engine control unit (ECU). We interpret error codes, test sensors, and pinpoint precisely why your car has warning lights or runs pooly. We explain issues clearly with absolute transparency.',
    iconName: 'Cpu',
    priceRange: '$75 - $120',
    duration: '30 - 60 Mins',
    symptoms: ['Check engine light is ON', 'ABS light illuminated', 'Traction warning light', 'Car powers down intermittently', 'Dashboard warning alerts']
  },
  {
    id: 'brake-repair',
    title: 'Brake Repair & Service',
    description: 'On-site brake pad, rotor, caliper replacement, and complete braking system servicing.',
    fullDetails: 'A properly functioning brake system is paramount to your safety. We perform complete diagnostic inspections, swap worn brake pads, replace warped rotors, grease slider pins, check calipers, and handle fluid top-offs. All done directly at your home or office.',
    iconName: 'ShieldAlert',
    priceRange: '$120 - $280 per axle',
    duration: '1 - 1.5 Hours',
    symptoms: ['Squealing or grinding noise when braking', 'Soft or spongy brake pedal', 'Vibration in steering wheel while braking', 'Brake wear dashboard light']
  },
  {
    id: 'battery-service',
    title: 'Battery Service & Replacement',
    description: 'On-site battery testing, terminal cleaning, and professional premium battery replacement with alternator checks.',
    fullDetails: 'If your car won\'t start, our mobile battery response retrieves a brand new, premium warrantied battery matching your vehicle specs, installs it safely, applies anti-corrosive sprays, tests your starting system to verify correct alternator charging output.',
    iconName: 'BatteryCharging',
    priceRange: '$95 - $180+ (Includes core charge & installation)',
    duration: '20 - 40 Mins',
    symptoms: ['Slow engine crank', 'Clicking sound when turning key', 'Battery warning light on dash', 'Completely dead vehicle with no lights']
  },
  {
    id: 'starter-alternator',
    title: 'Starter & Alternator Repair',
    description: 'Electrical charging and starting system diagnosis and full component replacement.',
    fullDetails: 'A failing charging system or dead starter will leave you stranded. We run complete live circuit load tests. If the alternator or starter is dead, we source durable premium-grade replacements and perform the complete replacement on-site to get your charging system healthy.',
    iconName: 'Zap',
    priceRange: '$180 - $380+',
    duration: '1.5 - 2.5 Hours',
    symptoms: ['Engine clicks but won\'t crank', 'Battery drains while driving', 'Headlights dimming or flickering', 'Battery light comes on while engine is running']
  },
  {
    id: 'oil-changes',
    title: 'Oil & Filter Changes',
    description: 'Convenient on-site oil changes and multi-point vehicle preventive inspections.',
    fullDetails: 'Skip waiting in cramped waiting rooms or quick-lube shops. We come to your home or office, perform a quick and completely clean oil replacement using premium full-synthetic or high-mileage oil (according to manufacture recommendation), fresh premium filter assembly, and verify auxiliary fluid levels.',
    iconName: 'Droplet',
    priceRange: '$70 - $110 (Full synthetic / High-mileage)',
    duration: '30 - 45 Mins',
    symptoms: ['Overdue oil sticker date', 'Dark or gritty engine oil', 'Low oil pressure indicator', 'Preventive periodic maintenance check']
  },
  {
    id: 'suspension-repair',
    title: 'Suspension Repair & Steering',
    description: 'Shock absorber, strut, steering link, control arm, and sway bar link replacement.',
    fullDetails: 'Restore your vehicle\'s handling and passenger comfort. We check steering bushings, ball joints, control arms, and replace worn out front or rear shocks and struts to eliminate safety hazards, clunks, or abnormal tire wear on Kentucky roads.',
    iconName: 'Activity',
    priceRange: '$140 - $350+',
    duration: '1.5 - 3 Hours',
    symptoms: ['Clunking noise over bumps', 'Car bounces several times after bumps', 'Steering wheel feels loose or drifts', 'Abnormal wear on tire shoulders']
  },
  {
    id: 'cooling-system',
    title: 'Cooling System Repair & Flushing',
    description: 'Radiator, replacement thermostat, water pump installation, and fluid leak repairs.',
    fullDetails: 'An overheated engine can lead to catastrophic internal damage (like blown head gaskets). Our mobile cooling diagnosis finds pressure leaks in radiators, failing water pumps, failed fan clutches, or stuck thermostats. We replace components and refill with proper coolant.',
    iconName: 'ThermometerSnowflake',
    priceRange: '$110 - $320+',
    duration: '1 - 2.5 Hours',
    symptoms: ['Dashboard temperature gauge rising', 'Steam rising from under hood', 'Smell of sweet, burning coolant fluids', 'Bright green or orange fluid pooling under car']
  },
  {
    id: 'tune-ups',
    title: 'Preventive Tune-Ups',
    description: 'Spark plug upgrades, ignition wire replacements, coil boots, and air filtration service.',
    fullDetails: 'Maximize fuel economy and restore smooth combustion. We test cylinder sparks, swap worn spark plugs with premium long-life iridium plugs, inspect air/cabin filters, clean throttle bodies, and clear historical misfire codes for optimized performance.',
    iconName: 'Settings',
    priceRange: '$90 - $190+',
    duration: '45 - 90 Mins',
    symptoms: ['Engine missing or idling rough', 'Poorer gas mileage lately', 'Sluggish acceleration output', 'Hard starts in cold weather']
  },
  {
    id: 'roadside-assistance',
    title: 'Roadside Assistance',
    description: 'Emergency jumping, fluid delivery, belt fixes, and minor tactical mechanical roadside rescues.',
    fullDetails: 'Stuck on the side of the road in Larue county or nearby? We provide rapid physical dispatch to jump-start dead systems, diagnose no-start situations, top off coolant to prevent lockups, inspect failure points, and get you back rolling securely.',
    iconName: 'Truck',
    priceRange: '$65 - $130+',
    duration: '20 - 50 Mins',
    symptoms: ['Car died on highway shoulder', 'Steam pouring from engine during transit', 'Belt snapped while driving', 'Warning lights flashed, then car died']
  }
];
