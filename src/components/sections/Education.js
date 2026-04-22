import { Container } from 'react-bootstrap';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useMemo, useRef } from 'react';
import Reveal from '../Reveal';

const EDUCATION = [
  {
    period: '2019 — 2023',
    place: 'University name',
    title: 'B.Sc. Computer Science',
  },
  {
    period: '2022',
    place: 'Bootcamp name',
    title: 'Frontend Track',
  },
  {
    period: 'Sekarang',
    place: 'Self-study',
    title: 'Motion + A11y + Performance',
  },
];

export default function Education() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'end 0.2'],
  });

  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.4 });
  const items = useMemo(() => EDUCATION, []);

  return (
    <section ref={sectionRef} id="education" className="section section--tight">
      <Container>
        <Reveal as="header" className="sectionHeader">
          <p className="sectionKicker">Education</p>
          <h2 className="sectionTitle">A short branching path.</h2>
        </Reveal>

        <div className="eduTree" role="region" aria-label="Education tree">
          <div className="eduTree__trunk" aria-hidden="true">
            <div className="eduTree__trunkBase" />
            {!shouldReduceMotion && (
              <motion.div className="eduTree__trunkFill" style={{ scaleY: progress }} />
            )}
          </div>

          <ol className="eduTree__list">
            {items.map((e, idx) => {
              const side = idx % 2 === 0 ? 'left' : 'right';
              return (
                <motion.li
                  key={`${e.period}-${e.place}`}
                  className={`eduTree__row eduTree__row--${side}`}
                  initial={false}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                >
                  <div className="eduTree__cell eduTree__cell--left">
                    {side === 'left' && (
                      <Reveal className="eduCard" delay={0.06 * idx}>
                        <p className="eduCard__period">{e.period}</p>
                        <h3 className="eduCard__place">{e.place}</h3>
                        <p className="eduCard__title">{e.title}</p>
                      </Reveal>
                    )}
                  </div>

                  <div className="eduTree__cell eduTree__cell--mid" aria-hidden="true">
                    <span className={`eduTree__node ${idx === 0 ? 'eduTree__node--first' : ''}`} />
                  </div>

                  <div className="eduTree__cell eduTree__cell--right">
                    {side === 'right' && (
                      <Reveal className="eduCard" delay={0.06 * idx}>
                        <p className="eduCard__period">{e.period}</p>
                        <h3 className="eduCard__place">{e.place}</h3>
                        <p className="eduCard__title">{e.title}</p>
                      </Reveal>
                    )}
                  </div>

                  {!shouldReduceMotion && (
                    <motion.span
                      className={`eduTree__branch eduTree__branch--${side}`}
                      initial={{ scaleX: 0, opacity: 0 }}
                      whileInView={{ scaleX: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-10% 0px -20% 0px' }}
                      transition={{ duration: 0.65, ease: [0.21, 0.8, 0.2, 1] }}
                      aria-hidden="true"
                    />
                  )}
                </motion.li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
