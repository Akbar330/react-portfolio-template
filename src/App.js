import './App.css';
import NavBar from './components/NavBar';
import ScrollProgress from './components/ScrollProgress';
import Footer from './components/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Education from './components/sections/Education';
import Skills from './components/sections/Skills';
import TechStack from './components/sections/TechStack';
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';

function App() {
  return (
    <div className="App">
      <ScrollProgress />
      <NavBar />
      <main className="main">
        <Hero />
        <About />
        <Education />
        <Skills />
        <TechStack />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
