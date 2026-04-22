import { useMemo, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { motion, useReducedMotion } from 'framer-motion';
import Reveal from '../Reveal';

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const email = useMemo(() => 'you@example.com', []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="contact" className="section section--tight">
      <Container>
        <Reveal as="header" className="sectionHeader">
          <p className="sectionKicker">Contact</p>
          <h2 className="sectionTitle">Let’s talk about your project.</h2>
        </Reveal>

        <Row className="g-4">
          <Col lg={7}>
            <Reveal className="cardGlass cardGlass--padded">
              <form
                className="contactForm"
                onSubmit={(e) => {
                  e.preventDefault();
                  copyEmail();
                }}
              >
                <div className="fieldRow">
                  <label className="field">
                    <span className="field__label">Name</span>
                    <input className="field__input" name="name" placeholder="Your name" />
                  </label>
                  <label className="field">
                    <span className="field__label">Email</span>
                    <input className="field__input" name="email" placeholder="you@domain.com" />
                  </label>
                </div>

                <label className="field">
                  <span className="field__label">Message</span>
                  <textarea
                    className="field__input field__input--textarea"
                    name="message"
                    placeholder="Tell me what you’re building…"
                    rows={5}
                  />
                </label>

                <motion.button
                  type="submit"
                  className="btn-primaryGlow btn-primaryGlow--block"
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                >
                  {copied ? 'Email copied!' : 'Copy my email'}
                  <span className="btn-primaryGlow__sheen" aria-hidden="true" />
                </motion.button>

                <p className="mutedText mutedText--small">
                  Or send directly: <a href={`mailto:${email}`}>{email}</a>
                </p>
              </form>
            </Reveal>
          </Col>

          <Col lg={5}>
            <Reveal className="cardGlass cardGlass--padded h-100">
              <div className="contactSide">
                <div className="contactSide__item">
                  <p className="contactSide__label">Availability</p>
                  <p className="contactSide__value">Freelance & full-time (depending on schedule).</p>
                </div>
                <div className="contactSide__item">
                  <p className="contactSide__label">Location</p>
                  <p className="contactSide__value">City, Country (remote friendly)</p>
                </div>
                <div className="contactSide__item">
                  <p className="contactSide__label">Social</p>
                  <div className="socialRow">
                    <a
                      className="socialLink"
                      href="https://github.com"
                      aria-label="GitHub"
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub
                    </a>
                    <a
                      className="socialLink"
                      href="https://www.linkedin.com"
                      aria-label="LinkedIn"
                      target="_blank"
                      rel="noreferrer"
                    >
                      LinkedIn
                    </a>
                    <a
                      className="socialLink"
                      href="https://x.com"
                      aria-label="Twitter"
                      target="_blank"
                      rel="noreferrer"
                    >
                      X
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
