import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

export default function Reveal({
  as: Tag = 'div',
  children,
  className,
  delay = 0,
  once = true,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: '-10% 0px -25% 0px' });
  const shouldReduceMotion = useReducedMotion();

  const MotionTag = motion.create(Tag);

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20, filter: 'blur(10px)' }}
      animate={
        shouldReduceMotion
          ? undefined
          : isInView
            ? { opacity: 1, y: 0, filter: 'blur(0px)' }
            : { opacity: 0, y: 20, filter: 'blur(10px)' }
      }
      transition={{
        duration: 0.8,
        delay,
        ease: [0.21, 0.8, 0.2, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}

