import { Container } from 'react-bootstrap';
import Reveal from './Reveal';

export default function Footer() {
  return (
    <footer className="footer">
      <Container>
        <Reveal className="footer__inner">
          <p className="footer__text">© {new Date().getFullYear()} Your Name. Built with React.</p>
          <a className="footer__top" href="#home">
            Back to top
          </a>
        </Reveal>
      </Container>
    </footer>
  );
}
