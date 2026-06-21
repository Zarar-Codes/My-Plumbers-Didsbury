import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out"
      style={{ background: scrolled ? 'rgba(255,255,255,0.95)' : 'transparent', backdropFilter: scrolled ? 'blur(12px)' : 'none', boxShadow: scrolled ? '0 1px 3px rgba(0,0,0,0.06)' : 'none' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-[16px] shadow-clay-button bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] flex items-center justify-center">
              <span className="text-white font-display font-black text-sm">MP</span>
            </div>
            <span className="font-display font-extrabold text-lg lg:text-xl text-[#332F3A] tracking-tight">
              My Plumbers Didsbury
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
              >
                <Link
                  to={link.path}
                  className={`px-4 py-2 rounded-[20px] text-sm font-display font-bold transition-all duration-200 ${
                    location.pathname === link.path
                      ? 'bg-white shadow-clay-pressed-sm text-[#7C3AED]'
                      : 'text-[#635F69] hover:text-[#332F3A] hover:bg-white/50'
                  }`}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.a
              href="tel:+441614102470"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.3 }}
              className="ml-4 bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] text-white rounded-[20px] px-5 py-2.5 font-display font-bold text-sm flex items-center gap-2 shadow-clay-button hover:-translate-y-1 hover:shadow-clay-button-hover active:scale-[0.92] active:shadow-clay-pressed transition-all duration-200"
            >
              <Phone size={16} />
              Emergency Call
            </motion.a>
          </div>

          <button
            className="lg:hidden w-12 h-12 flex items-center justify-center rounded-[20px] bg-white shadow-clay-button text-[#332F3A] transition-all duration-200 active:scale-[0.92] active:shadow-clay-pressed"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl shadow-clay-card border-t border-white/30"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-5 py-3 rounded-[20px] text-base font-display font-bold transition-all duration-200 ${
                    location.pathname === link.path
                      ? 'bg-[#F4F1FA] shadow-clay-pressed-sm text-[#7C3AED]'
                      : 'text-[#635F69] hover:text-[#332F3A] hover:bg-white/50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:+441614102470"
                className="block w-full mt-4 bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] text-white rounded-[20px] px-5 py-4 font-display font-bold text-center shadow-clay-button active:scale-[0.92] active:shadow-clay-pressed transition-all duration-200"
              >
                <Phone size={18} className="inline mr-2" />
                Emergency Call: 0161 410 2470
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
