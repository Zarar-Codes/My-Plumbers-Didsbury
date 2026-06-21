import { motion } from 'framer-motion';
import { Star, Shield, Heart, Users, MapPin, Award, Phone } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import FadeInWhenVisible from '../components/FadeInWhenVisible';
import WordsPullUp from '../components/WordsPullUp';
import CountUp from '../components/CountUp';
import { Link } from 'react-router-dom';

const values = [
  { icon: Shield, title: 'Safety First', desc: 'Every job is done to the highest safety standards. We\'re Gas Safe registered and fully insured.' },
  { icon: Heart, title: 'Honest Service', desc: 'We treat every customer like family. No upselling, no unnecessary work — just honest advice and fair prices.' },
  { icon: Users, title: 'Community Focused', desc: 'We\'re proud to serve Didsbury and the surrounding areas. Local people, local service.' },
  { icon: Award, title: 'Quality Guaranteed', desc: 'We stand by our work with a full satisfaction guarantee. If you\'re not happy, we\'ll make it right.' },
];

const areas = ['Didsbury', 'Chorlton', 'Withington', 'West Didsbury', 'Fallowfield', 'Burnage', 'Levenshulme', 'Stockport', 'Heaton Mersey', 'Cheadle', 'Gatley', 'Manchester City Centre'];

export default function About() {
  return (
    <PageTransition>
      <div className="bg-[#F4F1FA] pt-16 lg:pt-20">
        {/* Hero */}
        <section className="relative py-20 lg:py-28 overflow-hidden bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h1 className="font-display font-black text-5xl lg:text-6xl text-[#332F3A] tracking-tight mb-4">About My Plumbers Didsbury</h1>
            <p className="text-[#635F69] text-lg max-w-2xl mx-auto">Family-run, Gas Safe registered, and trusted by the Didsbury community for years.</p>
          </div>
        </section>

        {/* Story */}
        <section className="py-16 lg:py-24 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <FadeInWhenVisible direction="right">
                <div className="card-clay p-10 lg:p-12">
                  <h2 className="section-title-clay mb-6">Our Story</h2>
                  <p className="text-[#635F69] text-lg leading-relaxed mb-4">My Plumbers Didsbury was founded with a simple mission: provide honest, reliable plumbing and heating services to the people of Didsbury and Manchester.</p>
                  <p className="text-[#635F69] text-lg leading-relaxed mb-4">What started as a one-man operation has grown into a trusted local business with a team of skilled, Gas Safe registered engineers. But we've never lost that personal touch — every customer matters, every job gets our full attention.</p>
                  <p className="text-[#635F69] text-lg leading-relaxed mb-6">We're proud to be rated <strong>4.9★ on Google</strong> with over 117 reviews. That trust is earned one job at a time, and we work hard every day to maintain it.</p>
                  <div className="flex items-center gap-1 text-[#F59E0B] mb-6">
                    {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                    <span className="text-[#332F3A] ml-2 font-display font-bold">4.9 ★ from 117+ reviews</span>
                  </div>
                  <a href="tel:+441614102470" className="btn-clay-primary inline-flex items-center gap-2"><Phone size={18} /> Call Us: 0161 410 2470</a>
                </div>
              </FadeInWhenVisible>
              <FadeInWhenVisible direction="left">
                <div className="relative">
                  <div className="card-clay p-4">
                    <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&h=700&fit=crop" alt="Our team" className="rounded-[24px] w-full h-[450px] object-cover" />
                  </div>
                  <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 200, damping: 10 }} className="absolute -bottom-6 -right-6 p-5 rounded-[20px] bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] text-white shadow-clay-card">
                    <p className="font-display font-black text-2xl">Years</p>
                    <p className="text-sm font-medium">of trusted service</p>
                  </motion.div>
                </div>
              </FadeInWhenVisible>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Google Rating', value: 4.9, suffix: '★', color: 'from-[#F59E0B] to-[#D97706]' },
                { label: 'Happy Customers', value: 117, suffix: '+', color: 'from-[#10B981] to-[#059669]' },
                { label: 'Years Experience', value: 15, suffix: '+', color: 'from-[#7C3AED] to-[#6D28D9]' },
                { label: 'Jobs Completed', value: 2500, suffix: '+', color: 'from-[#0EA5E9] to-[#0284C7]' },
              ].map((stat) => (
                <div key={stat.label} className="card-clay p-6 text-center">
                  <p className="font-display font-black text-4xl text-[#332F3A]">
                    <CountUp end={stat.value} />{stat.suffix}
                  </p>
                  <p className="text-[#635F69] text-sm font-medium mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Coverage */}
        <section className="py-16 lg:py-24 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <WordsPullUp text="Coverage Area" className="section-title-clay" />
              <p className="section-subtitle-clay mt-4">We serve Didsbury and all surrounding areas of Manchester.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {areas.map((area) => (
                <motion.div key={area} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.3 }} className="card-clay-hover p-5 text-center">
                  <MapPin size={20} className="text-[#7C3AED] mx-auto mb-2" />
                  <p className="font-display font-bold text-[#332F3A] text-sm">{area}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 lg:py-24 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <WordsPullUp text="Our Values" className="section-title-clay" />
              <p className="section-subtitle-clay mt-4">The principles that guide everything we do.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((v, index) => {
                const Icon = v.icon;
                return (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="card-clay-hover p-8 text-center"
                  >
                    <div className="w-16 h-16 rounded-[20px] shadow-clay-pressed-sm bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] flex items-center justify-center mx-auto mb-5">
                      <Icon size={28} className="text-white" />
                    </div>
                    <h3 className="font-display font-extrabold text-xl text-[#332F3A] mb-2">{v.title}</h3>
                    <p className="text-[#635F69] text-sm leading-relaxed">{v.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="py-16 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-6">
              {[
                { icon: Shield, label: 'Gas Safe Registered', color: 'from-[#7C3AED] to-[#6D28D9]' },
                { icon: Star, label: '4.9★ Google Rated', color: 'from-[#F59E0B] to-[#D97706]' },
                { icon: Award, label: 'Checkatrade Approved', color: 'from-[#0EA5E9] to-[#0284C7]' },
                { icon: Users, label: 'Family-Run Business', color: 'from-[#10B981] to-[#059669]' },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.label} className="card-clay p-6 text-center min-w-[150px]">
                    <div className={`w-12 h-12 rounded-[16px] shadow-clay-pressed-sm bg-gradient-to-br ${b.color} flex items-center justify-center mx-auto mb-3`}>
                      <Icon size={22} className="text-white" />
                    </div>
                    <p className="font-display font-bold text-[#332F3A] text-xs">{b.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="card-clay p-12 lg:p-16 text-center">
              <h2 className="section-title-clay mb-4">Ready to work with us?</h2>
              <p className="text-[#635F69] text-lg mb-10 max-w-2xl mx-auto">Call us anytime, day or night. We're always here to help.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:+441614102470" className="btn-clay-primary text-base flex items-center justify-center gap-2"><Phone size={18} /> Call Now: 0161 410 2470</a>
                <Link to="/contact" className="btn-clay-secondary text-base">Get a Free Quote</Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
