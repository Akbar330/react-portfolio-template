import { Col, Container, Row } from 'react-bootstrap';
import { motion, useReducedMotion } from 'framer-motion';
import Reveal from '../Reveal';

const PROJECTS = [
  {
    title: 'Project One',
    desc: 'Replace this with a real project. Keep it short: what it is + what impact it had.',
    tags: ['React', 'Motion', 'SEO'],
    links: { live: 'https://example.com', code: 'https://github.com' },
  },
  {
    title: 'Project Two',
    desc: 'A second example project card with tags and links. Swap the thumb for an image later.',
    tags: ['UI', 'Charts', 'A11y'],
    links: { live: 'https://example.com', code: 'https://github.com' },
  },
  {
    title: 'Project Three',
    desc: 'Another placeholder project. Highlight constraints: speed, accessibility, or usability.',
    tags: ['Performance', 'UX', 'Components'],
    links: { live: 'https://example.com', code: 'https://github.com' },
  },
];

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="section">
      <Container>
        <Reveal as="header" className="sectionHeader">
          <p className="sectionKicker">Projects</p>
          <h2 className="sectionTitle">Replace these with your real work.</h2>
        </Reveal>

        <Row className="g-4">
          {PROJECTS.map((p, idx) => (
            <Col key={p.title} lg={4}>
              <motion.article
                className="projectCard"
                initial={false}
                whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              >
                <Reveal className="projectCard__inner" delay={0.07 * idx}>
                  <div className="projectCard__thumb" aria-hidden="true">
                    <div className="thumbShine" />
                    <div className="thumbGrid" />
                  </div>

                  <h3 className="projectCard__title">{p.title}</h3>
                  <p className="projectCard__desc">{p.desc}</p>

                  <div className="tagRow" aria-label={`${p.title} tech`}>
                    {p.tags.map((t) => (
                      <span key={t} className="tag tag--soft">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="projectCard__actions">
                    <a
                      className="btn-ghost btn-ghost--sm"
                      href={p.links.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live
                    </a>
                    <a
                      className="btn-ghost btn-ghost--sm"
                      href={p.links.code}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Code
                    </a>
                  </div>
                </Reveal>
              </motion.article>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
