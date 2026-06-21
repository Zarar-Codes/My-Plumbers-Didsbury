import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
  stagger?: number;
}

export default function StaggerChildren({ children, className = '', stagger = 0.08 }: Props) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={{ visible: { transition: { staggerChildren: stagger } }, hidden: {} }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
