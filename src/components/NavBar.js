import { useEffect, useMemo, useState } from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { motion, useReducedMotion } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'tech', label: 'Tech Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? 'home');

  useEffect(() => {
    if (!sectionIds?.length) return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];
        if (best?.target?.id) setActiveId(best.target.id);
      },
      { root: null, threshold: [0.25, 0.4, 0.6], rootMargin: '-20% 0px -60% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}

export default function NavBar() {
  const shouldReduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const sectionIds = useMemo(() => NAV_ITEMS.map((i) => i.id), []);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <Navbar
      expand="lg"
      expanded={expanded}
      onToggle={(v) => setExpanded(Boolean(v))}
      className={`portfolio-nav ${isScrolled ? 'is-scrolled' : ''}`}
      fixed="top"
      data-bs-theme="dark"
    >
      <Container className="portfolio-nav__inner">
        <Navbar.Brand
          href="#home"
          className="portfolio-nav__brand"
          onClick={(e) => {
            e.preventDefault();
            setExpanded(false);
            scrollToId('home');
          }}
        >
          <span className="brand-dot" aria-hidden="true" />
          <span>your-name</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="portfolio-nav" className="portfolio-nav__toggle" />

        <Navbar.Collapse id="portfolio-nav" className="portfolio-nav__collapse">
          <Nav className="ms-auto portfolio-nav__links" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <Nav.Link
                  key={item.id}
                  href={`#${item.id}`}
                  className={`portfolio-nav__link ${isActive ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setExpanded(false);
                    scrollToId(item.id);
                  }}
                >
                  <span className="portfolio-nav__linkText">{item.label}</span>
                  {!shouldReduceMotion && isActive ? (
                    <motion.span
                      className="portfolio-nav__underline"
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 520, damping: 34 }}
                    />
                  ) : (
                    <span className="portfolio-nav__underline portfolio-nav__underline--ghost" />
                  )}
                </Nav.Link>
              );
            })}

            <Nav.Link
              href="#projects"
              className="portfolio-nav__cta"
              onClick={(e) => {
                e.preventDefault();
                setExpanded(false);
                scrollToId('projects');
              }}
            >
              Use this template
              <span className="portfolio-nav__ctaGlow" aria-hidden="true" />
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
