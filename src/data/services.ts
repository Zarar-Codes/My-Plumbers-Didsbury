import type { Service } from '../types';

export const services: Service[] = [
  {
    id: 1,
    title: 'Emergency Call-Out',
    description: '24/7 emergency plumbing and heating service. We\'ll be at your door within the hour, any time of day or night.',
    icon: 'AlertTriangle',
    isEmergency: true,
    faq: 'Our emergency service operates 24/7, 365 days a year. The call-out fee covers the first hour including diagnosis. Parts and additional labour are quoted before any work begins.'
  },
  {
    id: 2,
    title: 'Boiler Repair & Servicing',
    description: 'Gas Safe registered engineers for boiler repairs, servicing, and installations. All major brands covered.',
    icon: 'Flame',
    isEmergency: true,
    faq: 'We service all major boiler brands including Worcester, Viessmann, Vaillant, and Ideal. Annual servicing is recommended to maintain warranty and ensure safe operation.'
  },
  {
    id: 3,
    title: 'Drain Cleaning',
    description: 'Blocked drains cleared fast using professional equipment. From kitchen sinks to main drains.',
    icon: 'Droplets',
    isEmergency: true,
    faq: 'We use high-pressure water jetting and drain rods to clear blockages. For persistent issues, we offer CCTV drain surveys to identify the root cause.'
  },
  {
    id: 4,
    title: 'Tap Installation & Repair',
    description: 'Dripping taps, cartridge replacements, and new tap installations. Modern and traditional styles fitted.',
    icon: 'Wrench',
    isEmergency: false,
    faq: 'Most tap repairs are completed in under an hour. We carry common cartridges and valves to minimise wait times for replacement parts.'
  },
  {
    id: 5,
    title: 'Leak Detection',
    description: 'Non-invasive leak detection using thermal imaging and acoustic equipment. Find hidden leaks without breaking walls.',
    icon: 'Search',
    isEmergency: true,
    faq: 'We use advanced thermal imaging and acoustic listening devices to locate leaks behind walls, under floors, and underground without unnecessary damage.'
  },
  {
    id: 6,
    title: 'Pipe Repair & Replacement',
    description: 'Repairing burst pipes, corroded sections, and complete re-piping for older properties.',
    icon: 'ArrowLeftRight',
    isEmergency: true,
    faq: 'Burst pipes are treated as emergencies. For older properties with lead or corroded pipes, we offer complete re-piping with modern materials.'
  },
  {
    id: 7,
    title: 'Toilet Installation & Repair',
    description: 'From running toilets to full bathroom suites. Quick, clean installation and repairs.',
    icon: 'Toilet',
    isEmergency: false,
    faq: 'We fit all types of toilets including close-coupled, back-to-wall, and wall-hung. Repairs typically involve float valves, flush mechanisms, or wax ring replacements.'
  },
  {
    id: 8,
    title: 'Shower Installation & Repair',
    description: 'Electric showers, mixer showers, and digital shower systems installed and maintained.',
    icon: 'ShowerHead',
    isEmergency: false,
    faq: 'We install and repair all shower types: electric, mixer, thermostatic, and digital. We also offer waterproofing and tiling preparation services.'
  },
  {
    id: 9,
    title: 'Water Heater Repair',
    description: 'Tank and tankless water heater repair, maintenance, and replacement. Hot water restored fast.',
    icon: 'Thermometer',
    isEmergency: true,
    faq: 'Whether you have a traditional tank system or a modern combi boiler, we diagnose and fix water heating issues quickly to restore your hot water.'
  },
  {
    id: 10,
    title: 'Waste Disposal',
    description: 'Waste disposal unit installation, repair, and replacement. Kitchen sink waste solutions.',
    icon: 'Trash2',
    isEmergency: false,
    faq: 'We install and repair all major waste disposal brands. Most repairs involve resetting the unit, clearing jams, or replacing worn components.'
  },
  {
    id: 11,
    title: 'Sewer Repair',
    description: 'Sewer line inspection, repair, and replacement. Trenchless solutions where possible.',
    icon: 'MapPin',
    isEmergency: true,
    faq: 'Sewer repairs can be complex. We offer CCTV surveys to diagnose issues and recommend the most cost-effective solution, including trenchless repair options.'
  },
  {
    id: 12,
    title: 'Bathroom Installation',
    description: 'Full bathroom design and installation. From small refurbishments to complete renovations.',
    icon: 'Bath',
    isEmergency: false,
    faq: 'We manage the entire bathroom installation process including plumbing, tiling, fitting, and decorating. Typical installations take 5-10 days depending on scope.'
  }
];
