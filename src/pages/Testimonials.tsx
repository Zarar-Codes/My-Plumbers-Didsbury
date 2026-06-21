import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import WordsPullUp from '../components/WordsPullUp';
import { reviews } from '../data/reviews';

const allServices = [...new Set(reviews.map(r => r.service))];

export default function Testimonials() {
  const [filter, setFilter] = useState('All');
  const [visible, setVisible] = useState(6);

  const filtered = filter === 'All' ? reviews : reviews.filter(r => r.service === filter);
  const displayed = filtered.slice(0, visible);

  return (
    <PageTransition>
      <div className="bg-[#F4F1FA] pt-16 lg:pt-20">
        <section className="relative py-20 lg:py-28 overflow-hidden bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="flex items-center justify-center gap-1 text-[#F59E0B] mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} size={28} fill="currentColor" />)}
            </div>
            <WordsPullUp text="What Our Customers Say" className="font-display font-black text-5xl lg:text-6xl text-[#332F3A] tracking-tight" />
            <p className="text-[#635F69] text-lg max-w-2xl mx-auto mt-4">Rated 4.9★ on Google with over 117 reviews. Here's what your neighbours are saying.</p>
          </div>
        </section>

        {/* Filter */}
        <div className="sticky top-16 lg:top-20 z-30 bg-[#F4F1FA] py-6 border-b border-white/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 justify-center">
              {['All', ...allServices].map(s => (
                <button key={s} onClick={() => { setFilter(s); setVisible(6); }}
                  className={`px-5 py-2.5 rounded-[20px] text-sm font-display font-bold transition-all duration-200 ${
                    filter === s ? 'shadow-clay-pressed-sm text-[#7C3AED] bg-white' : 'text-[#635F69] hover:text-[#332F3A] bg-white/50 shadow-clay-button'
                  }`}
                >
                  {s} ({s === 'All' ? reviews.length : reviews.filter(r => r.service === s).length})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <section className="py-12 lg:py-20 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayed.map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="card-clay-hover p-8"
                >
                  <div className="flex items-center gap-1 text-[#F59E0B] mb-3">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="font-display font-bold text-[#332F3A]">{review.name}</p>
                  <p className="text-[#635F69] text-xs mb-4">{review.service} &bull; {new Date(review.date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</p>
                  <p className="text-[#635F69] leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                </motion.div>
              ))}
            </div>

            {visible < filtered.length && (
              <div className="text-center mt-12">
                <button onClick={() => setVisible(v => Math.min(v + 6, filtered.length))} className="btn-clay-secondary">Load More Reviews ({filtered.length - visible} remaining)</button>
              </div>
            )}

            {displayed.length === 0 && <div className="text-center py-20"><p className="text-[#635F69] text-lg">No reviews found for this category.</p></div>}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
