import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface MotionSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const MotionSection: React.FC<MotionSectionProps> = ({ children, className = '', id }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
};
