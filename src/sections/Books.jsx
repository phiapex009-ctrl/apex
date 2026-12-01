import { useState } from 'react';
import Reveal from '../components/Reveal';

const TABS = [
  { id: 'about', label: 'About the Book' },
  { id: 'idea', label: 'The Idea' },
  { id: 'themes', label: 'Key Themes' },
  { id: 'quotes', label: 'Selected Quotes' },
  { id: 'reviews', label: 'Reader Reviews' }
];

const THEMES = [
  ['THE EGO CEILING', 'How identity becomes the invisible limit on everything you are capable of.'],
  ['AMBITION WITHOUT ARROGANCE', 'Wanting more without needing to be seen wanting it.'],
  ['THE DISCIPLINE OF SILENCE', 'Why the loudest ambitions are usually the least built.'],
  ['HONEST MIRRORS', 'The people and questions that tell you the truth about yourself.'],
  ['DISCOMFORT AS TEACHER', 'Growth as a deliberate relationship with difficulty.'],
  ['THE LONG ROAD', 'Choosing the slower, unglamorous path that actually arrives.']
];

const BOOK_QUOTES = [
  'Ego takes you where potential can’t — because ego will always choose the story over the work.',
  'The moment you need to be seen, you have handed your discipline to an audience.',
  'Potential is a debt. Ego is the interest you pay for never settling it.',
  'You cannot outgrow a version of yourself you are still defending.'
];

const READER_NOTES = [
  {
    quote:
      'I expected motivation. What I got was a mirror. The chapter on ego as a ceiling reframed three years of my own excuses.',
    name: 'Advance reader',
    role: 'Founder'
  },
  {
    quote:
      'Quiet, exact, and unkind in the most useful way. It never flatters you into action — it makes inaction feel expensive.',
    name: 'Advance reader',
    role: 'Designer'
  },
  {
    quote:
      'The rare book about ambition that does not worship ambition. I finished it and immediately cancelled two things I was doing for applause.',
    name: 'Advance reader',
    role: 'Writer'
  }
];

export default function Books() {
  const [tab, setTab] = useState('about');

  return (
    <section id="books" className="section books">
      <div className="books__spotlight" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="section-head section-head--center">
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow__line" aria-hidden="true" />
            04 — Books
            <span className="eyebrow__line" aria-hidden="true" />
          </p>
          <h2 className="display">THE BOOKSHELF</h2>
          <p className="subtitle">One idea, taken all the way down.</p>
        </Reveal>

        <div className="book-stage">
          <Reveal className="book-stage__cover">
            <div className="book">
              <div className="book__inner">
                <img
                  src="/images/book-cover.svg"
                  alt="Cover of EGO TAKES YOU WHERE POTENTIAL CAN'T. by Utkarsh Kashyap"
                  width="900"
                  height="1350"
                  loading="lazy"
                />
                <span className="book__sheen" aria-hidden="true" />
              </div>
              <span className="book__shadow" aria-hidden="true" />
            </div>
            <p className="book__shelf">
              <span aria-hidden="true" />
              Volume I of the Apex library
              <span aria-hidden="true" />
            </p>
          </Reveal>

          <Reveal className="book-stage__detail" delay={100}>
            <p className="book__kicker">The debut work</p>
            <h3 className="book__title">EGO TAKES YOU WHERE POTENTIAL CAN’T.</h3>
            <p className="book__author">UTKARSH KASHYAP</p>

            <div className="tabs" role="tablist" aria-label="Book details">
              {TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={tab === item.id}
                  aria-controls={`panel-${item.id}`}
                  className={`tab${tab === item.id ? ' is-active' : ''}`}
                  onClick={() => setTab(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div
              className="tab-panel"
              role="tabpanel"
              id={`panel-${tab}`}
              aria-labelledby={`tab-${tab}`}
            >
              {tab === 'about' && (
                <div className="prose">
                  <p>
                    <strong>Ego Takes You Where Potential Can’t.</strong> is a study of the most
                    expensive thing a person can carry: the story they tell about themselves.
                  </p>
                  <p>
                    Ego is not loudness. It is the quiet insistence that you already know, already
                    arrived, already deserve. It builds a convincing identity and then defends it
                    against the very growth that identity was supposed to serve. This book follows
                    that mechanism to its end — and offers the harder, slower alternative.
                  </p>
                  <p>
                    Written for the ambitious and the unfinished, it is less a motivational book
                    than a manual for removing the ceiling you built yourself.
                  </p>
                </div>
              )}

              {tab === 'idea' && (
                <div className="prose">
                  <p className="prose__lead">
                    Ego can carry you further than talent — for a while. Then it becomes the exact
                    distance you cannot cross.
                  </p>
                  <p>
                    The central argument is uncomfortable: your potential is rarely limited by
                    ability. It is limited by the part of you that needs to be right, needs to be
                    recognised, and needs the story to stay intact.
                  </p>
                  <p>
                    Potential is not something you discover and then enjoy. It is something you
                    keep paying for — in silence, in repetition, in the willingness to be a
                    beginner long after it stops being impressive.
                  </p>
                </div>
              )}

              {tab === 'themes' && (
                <ul className="themes">
                  {THEMES.map(([title, text], index) => (
                    <li key={title}>
                      <span className="themes__num">{String(index + 1).padStart(2, '0')}</span>
                      <div>
                        <h4>{title}</h4>
                        <p>{text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {tab === 'quotes' && (
                <ul className="book-quotes">
                  {BOOK_QUOTES.map((quote) => (
                    <li key={quote}>
                      <blockquote>{quote}</blockquote>
                    </li>
                  ))}
                </ul>
              )}

              {tab === 'reviews' && (
                <ul className="book-reviews">
                  {READER_NOTES.map((note) => (
                    <li key={note.quote}>
                      <span className="stars" aria-label="Five out of five">
                        ★★★★★
                      </span>
                      <blockquote>{note.quote}</blockquote>
                      <p className="book-reviews__who">
                        {note.name} · <span>{note.role}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <a className="btn btn--gold btn--wide" href="#connect">
              Request the book <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
