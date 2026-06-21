import { Link } from 'react-router-dom';
import { Phone, MapPin, Star, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#F4F1FA] pt-16 pb-8 relative overflow-hidden">
      <div className="absolute -bottom-[20%] -left-[10%] h-[40vh] w-[40vh] rounded-full bg-[#8B5CF6]/5 blur-3xl animate-clay-float-delayed pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <div className="card-clay p-8">
            <div className="w-12 h-12 rounded-[16px] shadow-clay-button bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] flex items-center justify-center mb-4">
              <span className="text-white font-display font-black text-base">MP</span>
            </div>
            <h3 className="font-display font-extrabold text-xl text-[#332F3A] mb-3">My Plumbers Didsbury</h3>
            <p className="text-[#635F69] text-sm leading-relaxed mb-4">
              Your trusted 24/7 emergency plumbing and heating service in Didsbury, Manchester. Gas Safe registered with over 117 five-star reviews.
            </p>
            <div className="flex items-center gap-1 text-[#F59E0B] mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
              <span className="text-[#332F3A] ml-2 font-display font-bold text-sm">4.9</span>
            </div>
          </div>

          <div className="card-clay p-8">
            <h4 className="font-display font-extrabold text-lg text-[#332F3A] mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Services', path: '/services' },
                { label: 'Pricing', path: '/pricing' },
                { label: 'Testimonials', path: '/testimonials' },
                { label: 'Projects', path: '/projects' },
                { label: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-[#635F69] hover:text-[#7C3AED] transition-colors duration-200 text-sm font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-clay p-8">
            <h4 className="font-display font-extrabold text-lg text-[#332F3A] mb-5">Services</h4>
            <ul className="space-y-3">
              {[
                'Emergency Call-Out',
                'Boiler Repair',
                'Drain Cleaning',
                'Leak Detection',
                'Pipe Repair',
                'Bathroom Installation',
              ].map((s) => (
                <li key={s}>
                  <Link to="/services" className="text-[#635F69] hover:text-[#7C3AED] transition-colors duration-200 text-sm font-medium">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-clay p-8">
            <h4 className="font-display font-extrabold text-lg text-[#332F3A] mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+441614102470" className="flex items-center gap-3 text-[#635F69] hover:text-[#7C3AED] transition-colors duration-200 text-sm font-medium">
                  <div className="w-9 h-9 rounded-[16px] shadow-clay-pressed-sm bg-[#F4F1FA] flex items-center justify-center flex-shrink-0">
                    <Phone size={16} className="text-[#7C3AED]" />
                  </div>
                  <span>0161 410 2470</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-[#635F69] text-sm">
                <div className="w-9 h-9 rounded-[16px] shadow-clay-pressed-sm bg-[#F4F1FA] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={16} className="text-[#7C3AED]" />
                </div>
                <span className="font-medium">Didsbury, Manchester, UK</span>
              </li>
              <li className="flex items-start gap-3 text-[#635F69] text-sm">
                <div className="w-9 h-9 rounded-[16px] shadow-clay-pressed-sm bg-[#F4F1FA] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock size={16} className="text-[#7C3AED]" />
                </div>
                <span className="font-medium">Open 24/7 — Always here for you</span>
              </li>
            </ul>
            <div className="mt-6 p-4 rounded-[20px] shadow-clay-pressed-sm bg-[#F4F1FA]">
              <p className="text-[#332F3A] font-display font-bold text-xs">Gas Safe Registered</p>
              <p className="text-[#635F69] text-xs mt-1">Always check your engineer is Gas Safe registered.</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 text-center text-[#635F69] text-sm border-t border-white/30">
          <p>&copy; {new Date().getFullYear()} My Plumbers Didsbury. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
