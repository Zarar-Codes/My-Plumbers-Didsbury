import { motion } from 'framer-motion';
import { Phone, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import PageTransition from '../components/PageTransition';
import WordsPullUp from '../components/WordsPullUp';
import { pricingPlans, pricingItems } from '../data/pricing';
import { Link } from 'react-router-dom';

const faqs = [
  { q: 'What is your call-out charge?', a: 'Our emergency call-out fee is £89 for the first hour, which includes diagnosis. Standard call-outs during business hours have no separate fee — you just pay the hourly rate.' },
  { q: 'Do you charge for quotes?', a: 'No. All quotes are completely free and obligation-free. We\'ll assess the job and give you a written quote before any work begins.' },
  { q: 'What forms of payment do you accept?', a: 'We accept cash, bank transfer, and all major credit/debit cards. Payment is due upon completion of the work.' },
  { q: 'Are there any hidden fees?', a: 'Absolutely not. We pride ourselves on transparent pricing. The price we quote is the price you pay. No surprises.' },
  { q: 'Do you offer any guarantees?', a: 'Yes. All our work comes with a 12-month workmanship guarantee. If something goes wrong, we\'ll fix it at no extra cost.' },
  { q: 'Do you charge more for evenings or weekends?', a: 'Our standard hourly rate applies Mon-Fri 8am-6pm. Evening and weekend call-outs are charged at our emergency rate, but we always quote upfront.' },
];

export default function Pricing() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <PageTransition>
      <div className="bg-[#F4F1FA] pt-16 lg:pt-20">
        <section className="relative py-20 lg:py-28 overflow-hidden bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <WordsPullUp text="Transparent Pricing" className="font-display font-black text-5xl lg:text-6xl text-[#332F3A] tracking-tight" />
            <p className="text-[#635F69] text-lg max-w-2xl mx-auto mt-4">No hidden fees, no surprises. Fair prices for quality work.</p>
          </div>
        </section>

        {/* Pricing Plans */}
        <section className="py-12 lg:py-20 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {pricingPlans.map((plan, index) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12, duration: 0.4 }}
                  className={`card-clay p-8 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-clay-card-hover ${plan.isPopular ? 'ring-2 ring-[#7C3AED]/30' : ''}`}
                >
                  {plan.isPopular && <div className="px-4 py-1.5 rounded-[20px] shadow-clay-pressed-sm bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] text-white text-[11px] font-display font-bold inline-block mb-4">Most Popular</div>}
                  <h3 className="font-display font-extrabold text-xl text-[#332F3A] mb-1">{plan.title}</h3>
                  <p className="font-display font-black text-4xl text-[#332F3A] mb-1">{plan.price}</p>
                  <p className="text-[#635F69] text-sm mb-6">{plan.description}</p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f, i) => (
                      <li key={i} className="text-[#635F69] text-sm flex items-start gap-3"><span className="text-[#10B981] mt-0.5">&#10003;</span>{f}</li>
                    ))}
                  </ul>
                  <a href="/contact" className={`block text-center py-3.5 rounded-[20px] font-display font-bold text-sm transition-all duration-200 ${plan.isPopular ? 'btn-clay-primary' : 'btn-clay-secondary'}`}>Get a Quote</a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Pricing Table */}
        <section className="py-16 lg:py-24 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <WordsPullUp text="Detailed Pricing" className="section-title-clay" />
              <p className="section-subtitle-clay mt-4">Prices may vary based on the specific job. Contact us for an exact quote.</p>
            </div>
            <div className="card-clay p-6 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/30">
                      <th className="text-left px-6 py-5 font-display font-extrabold text-[#332F3A]">Service</th>
                      <th className="text-left px-6 py-5 font-display font-extrabold text-[#332F3A]">Price Range</th>
                      <th className="text-left px-6 py-5 font-display font-extrabold text-[#332F3A] hidden md:table-cell">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pricingItems.map((item) => (
                      <tr key={item.id} className="border-b border-white/20 last:border-0">
                        <td className="px-6 py-4 font-medium text-[#332F3A]">{item.service}</td>
                        <td className="px-6 py-4 text-[#7C3AED] font-bold">{item.priceRange}</td>
                        <td className="px-6 py-4 text-[#635F69] hidden md:table-cell">{item.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="text-center mt-6"><p className="text-[#635F69] text-sm">All prices include parts and labour unless stated otherwise. No hidden fees.</p></div>
          </div>
        </section>

        {/* Price Match */}
        <section className="py-12 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-10 lg:p-12 rounded-[32px] shadow-clay-pressed bg-[#F4F1FA] text-center">
              <h3 className="font-display font-black text-3xl text-[#332F3A] mb-3">Price Match Guarantee</h3>
              <p className="text-[#635F69] max-w-2xl mx-auto mb-8 leading-relaxed">Found a better quote from another Gas Safe registered engineer? We'll match it. We're confident we offer the best value in Didsbury.</p>
              <a href="tel:+441614102470" className="btn-clay-primary inline-flex items-center gap-2"><Phone size={18} /> Call to discuss</a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 lg:py-24 bg-[#F4F1FA]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <WordsPullUp text="Pricing FAQ" className="section-title-clay" />
              <p className="section-subtitle-clay mt-4">Common questions about our pricing and charges.</p>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="card-clay p-6 transition-all duration-300">
                  <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex items-center justify-between w-full text-left font-display font-bold text-[#332F3A]">
                    {faq.q}
                    {openFaq === index ? <ChevronUp size={18} className="text-[#7C3AED] flex-shrink-0" /> : <ChevronDown size={18} className="text-[#7C3AED] flex-shrink-0" />}
                  </button>
                  {openFaq === index && <div className="mt-4 pt-4 border-t border-white/30 text-[#635F69] text-sm leading-relaxed">{faq.a}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="card-clay p-12 lg:p-16 text-center">
              <h2 className="section-title-clay mb-4">Need an exact quote?</h2>
              <p className="text-[#635F69] text-lg mb-10">Call us or fill in the contact form for a free, no-obligation quote.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:+441614102470" className="btn-clay-primary text-base flex items-center justify-center gap-2"><Phone size={18} /> Call Now: 0161 410 2470</a>
                <Link to="/contact" className="btn-clay-secondary text-base">Contact Form</Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
