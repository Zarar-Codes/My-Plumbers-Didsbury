import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import WordsPullUp from '../components/WordsPullUp';
import StaggerChildren from '../components/StaggerChildren';
import { projects } from '../data/projects';

const categories = ['All', ...new Set(projects.map(p => p.category))];
const cardVariants = { hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } } };

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <PageTransition>
      <div className="bg-[#F4F1FA] pt-16 lg:pt-20">
        {/* Hero */}
        <section className="relative py-20 lg:py-28 overflow-hidden bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <WordsPullUp text="Our Projects" className="font-display font-black text-5xl lg:text-6xl text-[#332F3A] tracking-tight" />
            <p className="text-[#635F69] text-lg max-w-2xl mx-auto mt-4">Before and after photos from real jobs. See the quality of our work for yourself.</p>
          </div>
        </section>

        {/* Filters */}
        <div className="sticky top-16 lg:top-20 z-30 bg-[#F4F1FA] py-6 border-b border-white/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map(cat => (
                <button key={cat} onClick={() => setFilter(cat)}
                  className={`px-5 py-2.5 rounded-[20px] text-sm font-display font-bold transition-all duration-200 ${
                    filter === cat ? 'shadow-clay-pressed-sm text-[#7C3AED] bg-white' : 'text-[#635F69] hover:text-[#332F3A] bg-white/50 shadow-clay-button'
                  }`}
                >{cat}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery */}
        <section className="py-12 lg:py-20 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <StaggerChildren stagger={0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map((project) => (
                  <motion.div
                    key={project.id} layout variants={cardVariants}
                    className="card-clay-hover p-4 cursor-pointer group"
                    onClick={() => setLightbox(project.id)}
                  >
                    <div className="relative h-56 rounded-[24px] overflow-hidden shadow-clay-pressed-sm bg-[#F4F1FA]">
                      <img src={project.after} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-3 left-3 px-3 py-1.5 rounded-[20px] shadow-clay-pressed-sm bg-white/80 backdrop-blur-xl text-[#7C3AED] text-[11px] font-display font-bold">{project.category}</div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="px-6 py-3 rounded-[20px] shadow-clay-button bg-white/90 backdrop-blur-xl text-[#332F3A] font-display font-bold text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Click to view</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-display font-extrabold text-lg text-[#332F3A] mb-1">{project.title}</h3>
                      <p className="text-[#635F69] text-sm leading-relaxed mb-2">{project.description}</p>
                      {project.feedback && <p className="text-[#635F69] text-xs italic">{project.feedback}</p>}
                    </div>
                  </motion.div>
                ))}
              </div>
            </StaggerChildren>
          </div>
        </section>

        {/* Lightbox */}
        <AnimatePresence>
          {lightbox !== null && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-[#F4F1FA]/95 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
              <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 w-12 h-12 rounded-[20px] shadow-clay-button bg-white flex items-center justify-center text-[#332F3A] hover:shadow-clay-button-hover transition-all duration-200 active:scale-[0.92] active:shadow-clay-pressed">
                <X size={22} />
              </button>
              {(() => {
                const project = projects.find(p => p.id === lightbox);
                if (!project) return null;
                return (
                  <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
                    <div className="card-clay p-4 mb-4">
                      <img src={project.after} alt={project.title} className="w-full rounded-[24px] max-h-[55vh] object-contain" />
                    </div>
                    <div className="card-clay p-8">
                      <h3 className="font-display font-extrabold text-xl text-[#332F3A] mb-2">{project.title}</h3>
                      <p className="text-[#635F69] leading-relaxed mb-2">{project.description}</p>
                      {project.feedback && <p className="text-[#635F69] italic">— {project.feedback}</p>}
                    </div>
                  </motion.div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
