import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, ChevronRight, Star, Clock, Shield, ThumbsUp, MapPin, Wrench, Droplets, Flame, Bath, Search, Thermometer, Trash2, Toilet, AlertTriangle, ArrowLeftRight, ShowerHead } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';
import WordsPullUp from '../components/WordsPullUp';
import FadeInWhenVisible from '../components/FadeInWhenVisible';
import StaggerChildren from '../components/StaggerChildren';
import ContactForm from '../components/ContactForm';
import { reviews } from '../data/reviews';
import { services } from '../data/services';
import { pricingPlans } from '../data/pricing';
import { projects } from '../data/projects';

const iconMap: Record<string, React.ComponentType<any>> = {
  Wrench, Droplets, Flame, Bath, Search, ArrowLeftRight, ShowerHead, Thermometer, Trash2, Toilet, AlertTriangle, MapPin,
};

const whyUs = [
  { icon: Clock, title: '24/7 Availability', desc: 'We\'re here around the clock, every day of the year. Emergencies don\'t wait, and neither should you.' },
  { icon: Shield, title: 'Gas Safe Registered', desc: 'Every engineer is fully Gas Safe registered and qualified. Your safety is our top priority.' },
  { icon: ThumbsUp, title: 'Upfront Pricing', desc: 'No hidden fees, no surprises. We quote before we start, so you know exactly what you\'re paying.' },
  { icon: Star, title: '5-Star Rated', desc: 'Rated 4.9★ on Google with over 117 reviews. Our reputation is built on quality work and happy customers.' },
  { icon: MapPin, title: 'Local & Reliable', desc: 'Based in Didsbury, we know the area inside out. Fast response times and a trusted local service.' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

export default function Home() {
  const orbColors = [
    'from-purple-400 to-purple-600',
    'from-pink-400 to-pink-600',
    'from-blue-400 to-blue-600',
    'from-emerald-400 to-emerald-600',
    'from-cyan-400 to-cyan-600',
    'from-amber-400 to-amber-600',
  ];

  return (
    <div className="bg-[#F4F1FA]">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 lg:pt-20 bg-[#F4F1FA]">
        <motion.div
          className="absolute inset-0"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        >
          <img src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=1920&h=1080&fit=crop" alt="" className="w-full h-full object-cover opacity-20" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4F1FA]/40 to-[#F4F1FA]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-xl text-[#F59E0B] px-5 py-2.5 rounded-[20px] shadow-clay-pressed-sm text-sm font-display font-bold mb-8"
            >
              <Star size={16} fill="currentColor" />
              4.9 ★ Rated &bull; 117+ Reviews
            </motion.div>

            <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tight mb-6">
              <span className="clay-text-gradient">
                Your Trusted 24/7 Emergency Plumber in Didsbury
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-[#635F69] text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Gas Safe registered, 4.9★ rated. We&apos;ll be there within the hour.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="tel:+441614102470"
                className="btn-clay-primary text-base flex items-center justify-center gap-2"
              >
                <Phone size={20} /> Call Now: 0161 410 2470
              </a>
              <a href="#contact" className="btn-clay-secondary text-base">Get a Free Quote</a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 lg:py-32 bg-[#F4F1FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <FadeInWhenVisible direction="right">
              <div className="card-clay p-10 lg:p-12">
                <h2 className="section-title-clay mb-6">Who We Are</h2>
                <p className="text-[#635F69] text-lg leading-relaxed mb-4">
                  My Plumbers Didsbury is a family-run plumbing and heating business serving Didsbury and the surrounding areas of Manchester. We&apos;re proud to be Gas Safe registered and trusted by over 117 local families.
                </p>
                <p className="text-[#635F69] text-lg leading-relaxed mb-6">
                  With years of hands-on experience, we treat every home like our own. Whether it&apos;s a midnight emergency or a full bathroom renovation, we bring the same commitment to quality, honesty, and reliability.
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  {['Gas Safe Registered', 'Checkatrade Approved', '4.9★ Google Rated'].map((badge, i) => (
                    <motion.span
                      key={badge}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.1, type: 'spring', stiffness: 200, damping: 10 }}
                      className="px-4 py-2 rounded-[20px] shadow-clay-pressed-sm bg-[#F4F1FA] text-[#332F3A] text-xs font-display font-bold"
                    >
                      {badge}
                    </motion.span>
                  ))}
                </div>
                <Link to="/about" className="btn-clay-primary inline-flex items-center gap-2">
                  Read Our Story <ChevronRight size={18} />
                </Link>
              </div>
            </FadeInWhenVisible>
            <FadeInWhenVisible direction="left">
              <div className="relative">
                <div className="card-clay p-4">
                  <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&h=700&fit=crop" alt="Professional plumber" className="rounded-[24px] w-full h-[450px] object-cover" />
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 10 }}
                  className="absolute -bottom-6 -left-6 p-5 rounded-[20px] shadow-clay-card bg-white/80 backdrop-blur-xl"
                >
                  <div className="flex items-center gap-1 text-[#F59E0B] mb-1">
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="font-display font-bold text-[#332F3A] text-sm">4.9 ★ from 117+ reviews</p>
                </motion.div>
              </div>
            </FadeInWhenVisible>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 lg:py-32 bg-[#F4F1FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <WordsPullUp text="Our Services" className="section-title-clay" />
            <p className="section-subtitle-clay mt-4">From emergency repairs to full installations, we handle it all with professionalism and care.</p>
          </div>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {services.map((service, index) => {
              const Icon = iconMap[service.icon] || Wrench;
              return (
                <motion.div
                  key={service.id}
                  variants={cardVariants}
                  className="card-clay-hover p-8 group"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 rounded-[20px] shadow-clay-pressed-sm bg-gradient-to-br ${orbColors[index % orbColors.length]} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={26} className="text-white" />
                    </div>
                    {service.isEmergency && (
                      <span className="px-3 py-1.5 rounded-[20px] shadow-clay-pressed-sm bg-[#F4F1FA] text-red-500 text-[11px] font-display font-bold" style={{ animation: 'glow-pulse 2s ease-in-out infinite' }}>
                        24/7 Emergency
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-[#332F3A] mb-3">{service.title}</h3>
                  <p className="text-[#635F69] text-sm leading-relaxed mb-5">{service.description}</p>
                  <Link to="/services" className="text-[#7C3AED] font-display font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all duration-300">
                    Learn More <ChevronRight size={16} />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
          <div className="text-center mt-12">
            <Link to="/services" className="btn-clay-secondary">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-32 bg-[#F4F1FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <WordsPullUp text="Why Choose Us" className="section-title-clay" />
            <p className="section-subtitle-clay mt-4">We&apos;re not just plumbers — we&apos;re your neighbours. Here&apos;s why Didsbury trusts us.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {whyUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="card-clay-hover p-8 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2, type: 'spring', stiffness: 200, damping: 10 }}
                    className={`w-16 h-16 rounded-[20px] shadow-clay-pressed-sm bg-gradient-to-br ${orbColors[index % orbColors.length]} flex items-center justify-center mx-auto mb-5`}
                  >
                    <Icon size={28} className="text-white" />
                  </motion.div>
                  <h3 className="font-display font-extrabold text-lg text-[#332F3A] mb-2">{item.title}</h3>
                  <p className="text-[#635F69] text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 lg:py-32 bg-[#F4F1FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <WordsPullUp text="What Our Customers Say" className="section-title-clay" />
            <p className="section-subtitle-clay mt-4">Rated 4.9★ on Google with over 117 five-star reviews. Here&apos;s what your neighbours are saying.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.slice(0, 6).map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.4, ease: 'easeInOut' }}
                className="card-clay-hover p-8"
              >
                <div className="flex items-center gap-1 text-[#F59E0B] mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ rotate: -10, opacity: 0 }}
                      whileInView={{ rotate: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 + i * 0.1 }}
                    >
                      <Star size={16} fill="currentColor" />
                    </motion.span>
                  ))}
                </div>
                <p className="font-display font-bold text-[#332F3A]">{review.name}</p>
                <p className="text-[#635F69] text-xs mb-4">{review.service} &bull; {new Date(review.date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</p>
                <p className="text-[#635F69] text-sm leading-relaxed">&ldquo;{review.text.length > 150 ? review.text.slice(0, 150) + '...' : review.text}&rdquo;</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/testimonials" className="btn-clay-secondary">Read All Reviews</Link>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 lg:py-32 bg-[#F4F1FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <WordsPullUp text="Recent Work" className="section-title-clay" />
            <p className="section-subtitle-clay mt-4">See the quality of our work for yourself. Before and after photos from real jobs.</p>
          </div>
          <StaggerChildren stagger={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.slice(0, 6).map((project) => (
                <motion.div
                  key={project.id}
                  variants={cardVariants}
                  className="card-clay-hover p-4 group"
                >
                  <div className="relative h-48 rounded-[24px] overflow-hidden shadow-clay-pressed-sm bg-[#F4F1FA]">
                    <img src={project.after} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-white font-display font-bold text-sm">{project.title}</span>
                    </div>
                    <div className="absolute top-3 left-3 px-3 py-1.5 rounded-[20px] shadow-clay-pressed-sm bg-white/80 backdrop-blur-xl text-[#7C3AED] text-[11px] font-display font-bold">
                      {project.category}
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-display font-extrabold text-lg text-[#332F3A] mb-1">{project.title}</h3>
                    <p className="text-[#635F69] text-sm leading-relaxed">{project.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </StaggerChildren>
          <div className="text-center mt-12">
            <Link to="/projects" className="btn-clay-secondary">View All Projects</Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 lg:py-32 bg-[#F4F1FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <WordsPullUp text="Transparent Pricing" className="section-title-clay" />
            <p className="section-subtitle-clay mt-4">No hidden fees, no surprises. What you see is what you pay.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.4 }}
                className={`card-clay p-8 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-clay-card-hover ${
                  plan.isPopular ? 'ring-2 ring-[#7C3AED]/30' : ''
                }`}
              >
                {plan.isPopular && (
                  <div className="px-4 py-1.5 rounded-[20px] shadow-clay-pressed-sm bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] text-white text-[11px] font-display font-bold inline-block mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="font-display font-extrabold text-xl text-[#332F3A] mb-1">{plan.title}</h3>
                <p className="font-display font-black text-4xl text-[#332F3A] mb-1">{plan.price}</p>
                <p className="text-[#635F69] text-sm mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, i) => (
                    <li key={i} className="text-[#635F69] text-sm flex items-start gap-3">
                      <span className="text-[#10B981] mt-0.5">&#10003;</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className={`block text-center py-3.5 rounded-[20px] font-display font-bold text-sm transition-all duration-200 ${
                  plan.isPopular ? 'btn-clay-primary' : 'btn-clay-secondary'
                }`}>Get a Quote</a>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/pricing" className="btn-clay-secondary">View Full Pricing</Link>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 lg:py-32 bg-[#F4F1FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <WordsPullUp text="Get In Touch" className="section-title-clay" />
            <p className="section-subtitle-clay mt-4">Call us anytime or send a message and we&apos;ll get back to you within 30 minutes.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <SectionWrapper>
              <div className="card-clay p-10 lg:p-12">
                <h3 className="font-display font-extrabold text-2xl text-[#332F3A] mb-2">Send Us a Message</h3>
                <p className="text-[#635F69] text-sm mb-8">Fill in the form and we&apos;ll get back to you within 30 minutes.</p>
                <ContactForm />
              </div>
            </SectionWrapper>
            <SectionWrapper>
              <div className="space-y-6">
                <a href="tel:+441614102470" className="card-clay-hover p-8 block">
                  <div className="w-14 h-14 rounded-[20px] shadow-clay-pressed-sm bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] flex items-center justify-center mb-4">
                    <Phone size={24} className="text-white" />
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-[#332F3A] mb-1">Call Us Anytime</h3>
                  <p className="font-display font-black text-2xl text-[#7C3AED] mb-1">0161 410 2470</p>
                  <p className="text-[#635F69] text-sm">24/7 Emergency line</p>
                </a>
                <div className="card-clay p-8">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-10 h-10 rounded-[16px] shadow-clay-pressed-sm bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] flex items-center justify-center">
                      <MapPin size={18} className="text-white" />
                    </div>
                    <h3 className="font-display font-extrabold text-lg text-[#332F3A]">Our Location</h3>
                  </div>
                  <p className="text-[#635F69] text-sm mb-5">Didsbury, Manchester, UK</p>
                  <div className="rounded-[20px] shadow-clay-pressed-sm bg-[#F4F1FA] p-2">
                    <div className="rounded-[16px] overflow-hidden">
                      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d38050.78074259212!2d-2.2475!3d53.416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487a4d1f0e5b0b0b%3A0x8e3c1e2f0a5c0b0!2sDidsbury%2C%20Manchester!5e0!3m2!1sen!2suk" width="100%" height="220" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Didsbury Map" />
                    </div>
                  </div>
                </div>
                <div className="p-6 rounded-[32px] shadow-clay-pressed bg-[#F4F1FA] flex items-center gap-4">
                  <div className="w-12 h-12 rounded-[16px] bg-gradient-to-br from-[#10B981] to-[#059669] shadow-clay-button flex items-center justify-center">
                    <Clock size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-[#332F3A]">Open 24 Hours</p>
                    <p className="text-[#635F69] text-sm">Always here when you need us</p>
                  </div>
                </div>
              </div>
            </SectionWrapper>
          </div>
        </div>
      </section>

      <div className="pb-24 lg:pb-0" />
    </div>
  );
}
