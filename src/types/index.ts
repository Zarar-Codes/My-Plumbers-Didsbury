export interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  service: string;
  date: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  isEmergency: boolean;
  faq?: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  before: string;
  after: string;
  description: string;
  feedback?: string;
}

export interface PricingPlan {
  id: number;
  title: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface PricingItem {
  id: number;
  service: string;
  priceRange: string;
  details: string;
}
