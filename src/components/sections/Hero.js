import { Container } from 'react-bootstrap';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useMemo, useRef } from 'react';
import ThreeHeroScene from '../ThreeHeroScene';

const headline = "Hi, I'm Your Name.";
const subline =
  'This is a portfolio template: clean layout, smooth motion, and a polished feel out of the box. Swap the copy, projects, and links in minutes.';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  const letters = useMemo(() => headline.split(''), []);

  return (
    <section ref={sectionRef} id="home" className="section hero">
      <ThreeHeroScene />
      {!shouldReduceMotion && (
        <motion.div className="hero__bg" style={{ y: bgY, opacity: bgOpacity }} aria-hidden="true">
          <div className="hero__orb hero__orb--a" />
          <div className="hero__orb hero__orb--b" />
          <div className="hero__grid" />
        </motion.div>
      )}

      <Container className="hero__inner">
        <motion.p
          className="hero__eyebrow"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.21, 0.8, 0.2, 1] }}
        >
          Portfolio Template
        </motion.p>

        <motion.h1
          className="hero__title"
          initial={shouldReduceMotion ? false : 'hidden'}
          animate={shouldReduceMotion ? undefined : 'show'}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.03, delayChildren: 0.1 } },
          }}
        >
          {letters.map((ch, idx) => (
            <motion.span
              key={`${ch}-${idx}`}
              className="hero__letter"
              variants={{
                hidden: { opacity: 0, y: 18, rotateX: 60, filter: 'blur(8px)' },
                show: {
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  filter: 'blur(0px)',
                  transition: { type: 'spring', stiffness: 540, damping: 36 },
                },
              }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          className="hero__subtitle"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14, filter: 'blur(10px)' }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.21, 0.8, 0.2, 1] }}
        >
          {subline}
        </motion.p>

        <motion.div
          className="hero__ctaRow"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.21, 0.8, 0.2, 1] }}
        >
          <a className="btn-primaryGlow" href="#projects">
            View projects
            <span className="btn-primaryGlow__sheen" aria-hidden="true" />
          </a>
          <a className="btn-ghost" href="#contact">
            Contact
          </a>
        </motion.div>

        {!shouldReduceMotion && (
          <motion.div
            className="hero__scrollHint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            aria-hidden="true"
          >
            <span className="hero__scrollDot" />
            <span className="hero__scrollText">Scroll</span>
          </motion.div>
        )}
      </Container>
    </section>
  );
}
