import { useEffect, useState } from 'react';
import Reveal from '../components/Reveal';

const FALLBACK = [
  {
    text: 'The journey is not about becoming perfect. It is about becoming greater than who you were yesterday.',
    source: 'Utkarsh Kashyap'
  },
  {
    text: 'Potential remains potential until you act.',
    source: '∮ Ap⋴x — Discipline'
  },
  {
    text: 'Your current circumstances do not define your final destination.',
    source: '∮ Ap⋴x — Ambition'
  },
  {
    text: 'Ego takes you where potential can’t.',
    source: 'Utkarsh Kashyap'
  },
  {
    text: 'Before conquering the external world, learn to command the internal one.',
    source: '∮ Ap⋴x — Self-Mastery'
  },
  {
    text: 'Comfort is a quiet ceiling. Discipline is the door out.',
    source: 'Utkarsh Kashyap'
  }
];

export default function Quotes() {
  const [quotes, setQuotes] = useState(FALLBACK);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let alive = true;
    fetch('/api/quotes')
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (alive && data && Array.isArray(data.quotes) && data.quotes.length > 0) {
          setQuotes(data.quotes);
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((value) => (value + 1) % quotes.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [quotes.length]);

  const featured = quotes[index % quotes.length] || FALLBACK[0];

  return (
    <section id="quotes" className="section quotes">
      <div className="quotes__glow" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="section-head section-head--center">
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow__line" aria-hidden="true" />
            06 — Quotes
            <span className="eyebrow__line" aria-hidden="true" />
          </p>
          <h2 className="display">LINES TO LIVE BY</h2>
        </Reveal>

        <Reveal className="quote-feature">
          <span className="quote-feature__mark" aria-hidden="true">
            “
          </span>
          <blockquote key={featured.text}>{featured.text}</blockquote>
          <p className="quote-feature__source">{featured.source}</p>
          <div className="quote-feature__controls">
            <button
              type="button"
              aria-label="Previous quote"
              onClick={() => setIndex((value) => (value - 1 + quotes.length) % quotes.length)}
            >
              ←
            </button>
            <span>
              {String((index % quotes.length) + 1).padStart(2, '0')} /{' '}
              {String(quotes.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              aria-label="Next quote"
              onClick={() => setIndex((value) => (value + 1) % quotes.length)}
            >
              →
            </button>
          </div>
        </Reveal>

        <div className="quote-grid">
          {quotes.slice(0, 6).map((quote, i) => (
            <Reveal className="quote-card" key={quote.text} delay={i * 70}>
              <p>{quote.text}</p>
              <span>{quote.source}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
