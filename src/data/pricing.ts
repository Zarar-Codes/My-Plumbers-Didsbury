import type { PricingPlan, PricingItem } from '../types';

export const pricingPlans: PricingPlan[] = [
  {
    id: 1,
    title: 'Emergency Call-Out',
    price: '£89',
    description: 'First hour includes diagnosis',
    features: [
      '24/7 response, 365 days a year',
      'Arrival within the hour',
      'Full diagnosis included',
      'No hidden fees',
      'All parts & labour quoted upfront'
    ],
    isPopular: false
  },
  {
    id: 2,
    title: 'Standard Hourly Rate',
    price: '£65',
    description: 'Per hour after first hour',
    features: [
      'Monday - Friday, 8am - 6pm',
      'No call-out fee',
      'All standard repairs',
      'Free written quote',
      'Payment on completion'
    ],
    isPopular: true
  },
  {
    id: 3,
    title: 'Boiler Repair',
    price: '£120',
    description: 'From £120 including diagnosis',
    features: [
      'All major brands covered',
      'Gas Safe registered engineers',
      'Fixed price repair option',
      '12-month workmanship guarantee',
      'Annual service available'
    ],
    isPopular: false
  },
  {
    id: 4,
    title: 'Bathroom Installation',
    price: 'From £2,500',
    description: 'Full supply & fit package',
    features: [
      'Complete project management',
      'All materials & fixtures',
      'Tiling & decorating included',
      'Typical 5-10 day installation',
      '10-year workmanship guarantee'
    ],
    isPopular: false
  }
];

export const pricingItems: PricingItem[] = [
  { id: 1, service: 'Emergency Call-Out (first hour)', priceRange: '£89', details: 'Includes diagnosis, 24/7' },
  { id: 2, service: 'Standard Hourly Rate', priceRange: '£65/hr', details: 'Mon-Fri 8am-6pm' },
  { id: 3, service: 'Boiler Repair (fixed price)', priceRange: '£120 - £350', details: 'Most common repairs' },
  { id: 4, service: 'Boiler Service', priceRange: '£80', details: 'Annual service & safety check' },
  { id: 5, service: 'Tap Repair', priceRange: '£65 - £120', details: 'Includes parts' },
  { id: 6, service: 'Tap Installation', priceRange: '£80 - £180', details: 'Supply & fit' },
  { id: 7, service: 'Toilet Repair', priceRange: '£75 - £150', details: 'Common repairs' },
  { id: 8, service: 'Toilet Installation', priceRange: '£150 - £350', details: 'Supply & fit' },
  { id: 9, service: 'Leak Detection', priceRange: '£89 - £200', details: 'Includes thermal imaging' },
  { id: 10, service: 'Pipe Repair', priceRange: '£80 - £250', details: 'Per section' },
  { id: 11, service: 'Drain Cleaning', priceRange: '£89 - £200', details: 'Clearing blockages' },
  { id: 12, service: 'Shower Repair', priceRange: '£75 - £200', details: 'Most issues fixed' },
  { id: 13, service: 'Shower Installation', priceRange: '£200 - £600', details: 'Supply & fit' },
  { id: 14, service: 'Water Heater Repair', priceRange: '£100 - £300', details: 'Tank & tankless' },
  { id: 15, service: 'Waste Disposal', priceRange: '£80 - £200', details: 'Most repairs & installs' },
  { id: 16, service: 'Bathroom Installation', priceRange: '£2,500 - £8,000', details: 'Full renovation' },
];
