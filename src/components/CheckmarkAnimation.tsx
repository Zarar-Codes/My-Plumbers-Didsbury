import { motion } from 'framer-motion';

export default function CheckmarkAnimation() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="flex-shrink-0">
      <motion.circle
        cx="24"
        cy="24"
        r="20"
        stroke="#10B981"
        strokeWidth="3"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
      <motion.path
        d="M16 24l5 5 11-11"
        stroke="#10B981"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, delay: 0.3, ease: 'easeOut' }}
      />
    </svg>
  );
}
