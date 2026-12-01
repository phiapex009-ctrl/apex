import { useEffect, useState } from 'react';
import Nav from './components/Nav';
import Footer from './components/Footer';
import ApexMark from './components/ApexMark';
import Home from './sections/Home';
import About from './sections/About';
import Philosophy from './sections/Philosophy';
import Vision from './sections/Vision';
import Books from './sections/Books';
import Reviews from './sections/Reviews';
import Quotes from './sections/Quotes';
import Writing from './sections/Writing';
import Connect from './sections/Connect';

const SECTION_IDS = [
  'home',
  'about',
  'philosophy',
  'vision',
  'books',
  'reviews',
  'quotes',
  'writing',
  'connect'
];

export default function App() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('home');
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setEntered(true), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const nodes = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!nodes.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="scroll-progress" style={{ width: `${progress}%` }} aria-hidden="true" />

      <div className={`preloader${entered ? ' is-done' : ''}`} aria-hidden="true">
        <ApexMark className="preloader__mark" />
        <span className="preloader__line" />
      </div>

      <Nav active={active} />

      <main className={entered ? 'is-entered' : ''}>
        <Home />
        <About />
        <Philosophy />
        <Vision />
        <Books />
        <Reviews />
        <Quotes />
        <Writing />
        <Connect />
      </main>

      <Footer />
    </>
  );
}
