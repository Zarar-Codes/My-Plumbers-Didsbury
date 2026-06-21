import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionWrapper from '../components/SectionWrapper';
import WordsPullUp from '../components/WordsPullUp';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  return (
    <PageTransition>
      <div className="bg-[#F4F1FA] pt-16 lg:pt-20">
        {/* Hero */}
        <section className="relative py-20 lg:py-28 overflow-hidden bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <WordsPullUp text="Contact Us" className="font-display font-black text-5xl lg:text-6xl text-[#332F3A] tracking-tight" />
            <p className="text-[#635F69] text-lg max-w-2xl mx-auto mt-4">We're always here to help. Call us anytime or send a message.</p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 lg:py-20 bg-[#F4F1FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <SectionWrapper>
                <div className="card-clay p-10 lg:p-12">
                  <h2 className="font-display font-extrabold text-2xl text-[#332F3A] mb-2">Send Us a Message</h2>
                  <p className="text-[#635F69] text-sm mb-8">Fill in the form below and we'll get back to you within 30 minutes.</p>
                  <ContactForm />
                </div>
              </SectionWrapper>

              <SectionWrapper>
                <div className="space-y-6">
                  <a href="tel:+441614102470" className="card-clay-hover p-8 block">
                    <div className="w-14 h-14 rounded-[20px] shadow-clay-pressed-sm bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] flex items-center justify-center mb-4">
                      <Phone size={24} className="text-white" />
                    </div>
                    <h3 className="font-display font-extrabold text-xl text-[#332F3A] mb-1">Call Us</h3>
                    <p className="font-display font-black text-2xl text-[#7C3AED] mb-1">0161 410 2470</p>
                    <p className="text-[#635F69] text-sm">Available 24/7 for emergencies</p>
                  </a>

                  <a href="https://wa.me/441614102470" target="_blank" rel="noopener noreferrer" className="card-clay-hover p-8 block">
                    <div className="w-14 h-14 rounded-[20px] shadow-clay-pressed-sm bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center mb-4">
                      <MessageCircle size={24} className="text-white" />
                    </div>
                    <h3 className="font-display font-extrabold text-xl text-[#332F3A] mb-1">WhatsApp</h3>
                    <p className="font-display font-bold text-lg text-[#10B981] mb-1">Message us on WhatsApp</p>
                    <p className="text-[#635F69] text-sm">Quick replies via text</p>
                  </a>

                  <div className="card-clay p-8">
                    <div className="flex items-start gap-4 mb-5">
                      <div className="w-10 h-10 rounded-[16px] shadow-clay-pressed-sm bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] flex items-center justify-center flex-shrink-0">
                        <MapPin size={18} className="text-white" />
                      </div>
                      <div><h3 className="font-display font-bold text-[#332F3A]">Location</h3><p className="text-[#635F69] text-sm">Didsbury, Manchester, UK</p></div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-[16px] shadow-clay-pressed-sm bg-gradient-to-br from-[#F59E0B] to-[#D97706] flex items-center justify-center flex-shrink-0">
                        <Clock size={18} className="text-white" />
                      </div>
                      <div><h3 className="font-display font-bold text-[#332F3A]">Hours</h3><p className="text-[#635F69] text-sm">Open 24 hours, 7 days a week</p><p className="text-[#10B981] font-bold text-sm">Always open for emergencies</p></div>
                    </div>
                  </div>

                  <div className="card-clay p-4">
                    <div className="rounded-[20px] shadow-clay-pressed-sm bg-[#F4F1FA]">
                      <div className="rounded-[16px] overflow-hidden">
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d38050.78074259212!2d-2.2475!3d53.416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487a4d1f0e5b0b0b%3A0x8e3c1e2f0a5c0b0!2sDidsbury%2C%20Manchester!5e0!3m2!1sen!2suk" width="100%" height="260" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Didsbury Map" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-[32px] shadow-clay-pressed bg-[#F4F1FA]">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-[16px] shadow-clay-button bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] flex items-center justify-center">
                        <Clock size={22} className="text-white" />
                      </div>
                      <div>
                        <p className="font-display font-extrabold text-[#332F3A]">Need help now?</p>
                        <a href="tel:+441614102470" className="font-display font-black text-lg text-[#7C3AED]">0161 410 2470</a>
                      </div>
                    </div>
                  </div>
                </div>
              </SectionWrapper>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
