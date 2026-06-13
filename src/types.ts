export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  fullDetails: string;
  iconName: string;
  priceRange: string;
  duration: string;
  symptoms: string[];
}

export interface ServiceArea {
  name: string;
  distanceMiles: number;
  dispatchTimeMin: number;
  featured: boolean;
  zipCodes: string[];
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  serviceReceived: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'pricing' | 'service';
}

export interface BookingSubmission {
  id: string;
  name: string;
  phone: string;
  email: string;
  vehicleMakeModel: string;
  serviceNeeded: string;
  currentLocation: string;
  message: string;
  submittedAt: string;
  status: 'pending' | 'dispatched' | 'completed';
}
