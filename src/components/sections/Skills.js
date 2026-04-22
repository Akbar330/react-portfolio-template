import { Col, Container, Row } from 'react-bootstrap';
import { motion, useReducedMotion } from 'framer-motion';
import Reveal from '../Reveal';

const SKILLS = [
  {
    title: 'UI Engineering',
    desc: 'Komponen reusable, konsistensi spacing/typography, dan pattern interaksi yang jelas.',
    tags: ['Components', 'Tokens', 'A11y'],
  },
  {
    title: 'Motion & Micro-interactions',
    desc: 'Animasi buat bantu hierarki & feedback: bukan ramai, tapi tepat.',
    tags: ['Framer Motion', 'CSS', 'Easing'],
  },
  {
    title: 'Performance',
    desc: 'Loading cepat, scroll mulus, input responsif — tetap aman di device mid.',
    tags: ['Lighthouse', 'Bundle', 'Perceived'],
  },
  {
    title: 'Product Thinking',
    desc: 'Fokus ke “yang kepakai”: UX jelas, default masuk akal, iterasi yang terukur.',
    tags: ['UX', 'Copy', 'Metrics'],
  },
];

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="section">
      <Container>
        <Reveal as="header" className="sectionHeader">
          <p className="sectionKicker">Highlights</p>
          <h2 className="sectionTitle">Built-in sections + motion patterns.</h2>
        </Reveal>

        <Row className="g-4">
          {SKILLS.map((s, idx) => (
            <Col key={s.title} md={6}>
              <motion.div
                className="skillCard"
                initial={false}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -6, rotateX: 2, rotateY: -2, transition: { duration: 0.2 } }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              >
                <Reveal className="skillCard__inner" delay={0.05 * idx}>
                  <div className="skillCard__top">
                    <h3 className="skillCard__title">{s.title}</h3>
                    <span className="skillCard__spark" aria-hidden="true" />
                  </div>
                  <p className="skillCard__desc">{s.desc}</p>
                  <div className="tagRow" aria-label={`${s.title} tags`}>
                    {s.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
