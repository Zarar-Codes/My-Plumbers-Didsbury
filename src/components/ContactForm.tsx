import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, AlertCircle } from 'lucide-react';
import CheckmarkAnimation from './CheckmarkAnimation';

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '', email: '', phone: '', service: '', message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const validate = () => {
    if (!formData.name.trim()) return 'Please enter your name';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return 'Please enter a valid email';
    if (!formData.phone.trim()) return 'Please enter your phone number';
    if (!formData.message.trim()) return 'Please enter your message';
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const error = validate();
    if (error) { alert(error); return; }
    setStatus('sending');

    try {
      const res = await fetch('https://formsubmit.co/ajax/zararahmed2024@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service || 'Not specified',
          message: formData.message,
        }),
      });

      if (!res.ok) throw new Error('Send failed');

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      setTimeout(() => setStatus('idle'), 6000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0, duration: 0.4 }}>
          <label className="block text-sm font-display font-bold text-[#332F3A] mb-2">Name *</label>
          <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-clay w-full" placeholder="Your name" required />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1, duration: 0.4 }}>
          <label className="block text-sm font-display font-bold text-[#332F3A] mb-2">Email *</label>
          <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="input-clay w-full" placeholder="your@email.com" required />
        </motion.div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15, duration: 0.4 }}>
          <label className="block text-sm font-display font-bold text-[#332F3A] mb-2">Phone *</label>
          <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="input-clay w-full" placeholder="0161 123 4567" required />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.25, duration: 0.4 }}>
          <label className="block text-sm font-display font-bold text-[#332F3A] mb-2">Service Needed</label>
          <select value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className="input-clay w-full appearance-none">
            <option value="">Select a service...</option>
            <option value="Emergency Call-Out">Emergency Call-Out</option>
            <option value="Boiler Repair">Boiler Repair</option>
            <option value="Drain Cleaning">Drain Cleaning</option>
            <option value="Leak Detection">Leak Detection</option>
            <option value="Tap Repair">Tap Repair / Installation</option>
            <option value="Toilet Repair">Toilet Repair / Installation</option>
            <option value="Pipe Repair">Pipe Repair</option>
            <option value="Bathroom Installation">Bathroom Installation</option>
            <option value="Other">Other</option>
          </select>
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.4 }}>
        <label className="block text-sm font-display font-bold text-[#332F3A] mb-2">Message *</label>
        <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={4} className="input-clay w-full resize-none" placeholder="Describe your issue..." required />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.4 }}>
        <button type="submit" disabled={status === 'sending'} className="btn-clay-primary w-full text-base flex items-center justify-center gap-2 disabled:opacity-60">
          {status === 'sending' ? 'Sending...' : <><Send size={18} /> Send Message</>}
        </button>
      </motion.div>
      {status === 'success' && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-3 p-5 rounded-[20px] shadow-clay-pressed bg-[#F4F1FA]">
          <CheckmarkAnimation />
          <span className="text-sm font-display font-bold text-[#332F3A]">Message sent successfully! We'll get back to you shortly.</span>
        </motion.div>
      )}
      {status === 'error' && (
        <div className="flex items-center gap-3 p-5 rounded-[20px] shadow-clay-pressed bg-[#F4F1FA]">
          <AlertCircle size={24} className="text-red-500 flex-shrink-0" />
          <span className="text-sm font-medium text-[#332F3A]">Failed to send. Please try again or call us directly.</span>
        </div>
      )}
    </form>
  );
}
