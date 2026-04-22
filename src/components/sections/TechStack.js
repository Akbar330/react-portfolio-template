import { Container } from 'react-bootstrap';
import { motion, useReducedMotion } from 'framer-motion';
import { useMemo } from 'react';
import Reveal from '../Reveal';

const STACK = [
  'React',
  'JavaScript',
  'TypeScript',
  'HTML',
  'CSS',
  'Tailwind',
  'Bootstrap',
  'Framer Motion',
  'Node.js',
  'Express',
  'REST API',
  'Git',
  'GitHub',
  'Vite',
  'Jest',
  'Testing Library',
  'Figma',
];

function MarqueeRow({ items, duration = 18, direction = 'left' }) {
  const shouldReduceMotion = useReducedMotion();
  const doubled = useMemo(() => [...items, ...items], [items]);

  if (shouldReduceMotion) {
    return (
      <div className="marquee" aria-label="Tech stack list">
        <div className="marquee__track marquee__track--static">
          {items.map((t) => (
            <span key={t} className="stackPill">
              {t}
            </span>
          ))}
        </div>
      </div>
    );
  }

  const from = direction === 'left' ? '0%' : '-50%';
  const to = direction === 'left' ? '-50%' : '0%';

  return (
    <div className="marquee" aria-label="Animated tech stack">
      <div
        className={`marquee__track marquee__track--${direction}`}
        style={{
          '--marquee-duration': `${duration}s`,
          '--marquee-from': from,
          '--marquee-to': to,
        }}
      >
        {doubled.map((t, idx) => (
          <motion.span
            key={`${t}-${idx}`}
            className="stackPill"
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
          >
            {t}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export default function TechStack() {
  const items = useMemo(() => STACK, []);

  return (
    <section id="tech" className="section">
      <Container>
        <Reveal as="header" className="sectionHeader">
          <p className="sectionKicker">Tech Stack</p>
          <h2 className="sectionTitle">A quick, scroll-friendly overview.</h2>
        </Reveal>

        <div className="stackPanel">
          <Reveal className="stackPanel__inner">
            <p className="mutedText">
              It scrolls slowly. Hover to pause, and hover each pill for micro-interactions.
            </p>
          </Reveal>

          <MarqueeRow items={items.slice(0, 10)} duration={18} direction="left" />
          <MarqueeRow items={items.slice(7)} duration={22} direction="right" />
        </div>
      </Container>
    </section>
  );
}
