import { Col, Container, Row } from 'react-bootstrap';
import Reveal from '../Reveal';

const STATS = [
  { label: 'Sections included', value: '6+' },
  { label: 'Animation style', value: 'Smooth' },
  { label: 'Setup time', value: 'Fast' },
];

export default function About() {
  return (
    <section id="about" className="section section--tight">
      <Container>
        <Reveal as="header" className="sectionHeader">
          <p className="sectionKicker">About</p>
          <h2 className="sectionTitle">A starter template you can actually ship.</h2>
        </Reveal>

        <Row className="g-4 align-items-stretch">
          <Col lg={7}>
            <Reveal className="cardGlass cardGlass--padded">
              <p className="leadText">
                Use this layout as a base for a personal portfolio, a freelancer page, or a simple
                landing. The UI is already polished with motion, spacing, and typography.
              </p>
              <p className="mutedText">
                Replace the placeholders with your name, education, tech stack, and projects. Keep
                it minimal, or expand it into a full multi-page site.
              </p>
            </Reveal>
          </Col>

          <Col lg={5}>
            <Reveal className="cardGlass cardGlass--padded h-100">
              <ul className="stats">
                {STATS.map((s) => (
                  <li key={s.label} className="stats__item">
                    <span className="stats__value">{s.value}</span>
                    <span className="stats__label">{s.label}</span>
                  </li>
                ))}
              </ul>
              <div className="chipRow" aria-label="Core toolkit">
                {['React', 'Bootstrap', 'Framer Motion', 'CSS', 'Three.js'].map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
