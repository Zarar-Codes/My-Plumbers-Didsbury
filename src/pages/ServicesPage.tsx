import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown, Phone, Wrench, Droplets, Flame, Bath, Search, ArrowLeftRight, ShowerHead, Thermometer, Trash2, Toilet, AlertTriangle, MapPin } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import WordsPullUp from '../components/WordsPullUp';
import { services } from '../data/services';

const iconMap: Record<string, React.ComponentType<any>> = {
  Wrench, Droplets, Flame, Bath, Search, ArrowLeftRight, ShowerHead, Thermometer, Trash2, Toilet, AlertTriangle, MapPin,
};

const orbColors = [
  'from-purple-400 to-purple-600',
  'from-pink-400 to-pink-600',
  'from-blue-400 to-blue-600',
  'from-emerald-400 to-emerald-600',
  'from-cyan-400 to-cyan-600',
  'from-amber-400 to-amber-600',
];

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <PageTransition>
      <div className="bg-[#F4F1FA] pt-16 lg:pt-20">
        <section className="relative py-20 lg:py-28 overflow-hidden bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <WordsPullUp text="Our Services" className="font-display font-black text-5xl lg:text-6xl text-[#332F3A] tracking-tight" />
            <p className="text-[#635F69] text-lg max-w-2xl mx-auto mt-4">Comprehensive plumbing and heating services for your home or business. Available 24/7.</p>
          </div>
        </section>

        {/* Emergency Banner */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="p-6 rounded-[32px] shadow-clay-pressed bg-[#F4F1FA] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-[20px] shadow-clay-button bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center flex-shrink-0">
                <AlertTriangle size={22} className="text-white" />
              </div>
              <div><p className="font-display font-extrabold text-[#332F3A]">Need emergency help?</p><p className="text-[#635F69] text-sm">We're available 24/7</p></div>
            </div>
            <a href="tel:+441614102470" className="btn-clay-primary flex items-center gap-2 flex-shrink-0"><Phone size={16} /> Call Now: 0161 410 2470</a>
          </div>
        </div>

        {/* Services List */}
        <section className="py-12 lg:py-20 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6">
              {services.map((service, i) => {
                const Icon = iconMap[service.icon] || Wrench;
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="card-clay-hover p-8 lg:p-10"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                      <div className="flex items-start gap-5 flex-1">
                        <div className={`w-14 h-14 rounded-[20px] shadow-clay-pressed-sm bg-gradient-to-br ${orbColors[i % orbColors.length]} flex items-center justify-center flex-shrink-0`}>
                          <Icon size={26} className="text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2 flex-wrap">
                            <h3 className="font-display font-extrabold text-xl text-[#332F3A]">{service.title}</h3>
                            {service.isEmergency && <span className="px-3 py-1 rounded-[20px] shadow-clay-pressed-sm bg-[#F4F1FA] text-red-500 text-[11px] font-display font-bold">24/7 Emergency</span>}
                          </div>
                          <p className="text-[#635F69] leading-relaxed">{service.description}</p>
                        </div>
                      </div>
                      <div className="flex-shrink-0"><Link to="/contact" className="btn-clay-primary text-sm">Book Now</Link></div>
                    </div>
                    {service.faq && (
                      <div className="mt-6 pt-6 border-t border-white/30">
                        <button onClick={() => setOpenFaq(openFaq === service.id ? null : service.id)} className="flex items-center justify-between w-full text-left font-display font-bold text-[#332F3A]">
                          <span>What to expect</span>
                          <ChevronDown size={18} className={`transition-transform duration-300 ${openFaq === service.id ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence>
                          {openFaq === service.id && (
                            <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="text-[#635F69] text-sm mt-3 overflow-hidden leading-relaxed">{service.faq}</motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Guarantees */}
        <section className="py-16 lg:py-24 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <WordsPullUp text="Our Guarantees" className="section-title-clay" />
              <p className="section-subtitle-clay mt-4">We stand behind every job we do.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Workmanship Guarantee', desc: 'All work is guaranteed for 12 months. If there\'s an issue, we\'ll fix it free of charge.' },
                { title: 'Upfront Pricing', desc: 'You\'ll get a clear, written quote before any work begins. No hidden charges, ever.' },
                { title: 'Satisfaction Guarantee', desc: 'If you\'re not completely satisfied, we\'ll make it right. Your happiness is our priority.' },
              ].map((g, i) => (
                <motion.div key={g.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card-clay-hover p-10 text-center">
                  <div className="w-16 h-16 rounded-[20px] shadow-clay-pressed-sm bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center mx-auto mb-5">
                    <span className="text-white text-2xl font-black">&#10003;</span>
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-[#332F3A] mb-2">{g.title}</h3>
                  <p className="text-[#635F69] text-sm leading-relaxed">{g.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="card-clay p-12 lg:p-16 text-center">
              <h2 className="section-title-clay mb-4">Not sure what you need?</h2>
              <p className="text-[#635F69] text-lg mb-10">Call us and we'll help diagnose the issue over the phone.</p>
              <a href="tel:+441614102470" className="btn-clay-primary inline-flex items-center gap-2 text-base"><Phone size={18} /> Call 0161 410 2470</a>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
