import { useEffect, useState } from 'react';
import ApexMark from './ApexMark';

const LINKS = [
  ['home', 'Home'],
  ['about', 'About'],
  ['philosophy', 'Philosophy'],
  ['vision', 'Vision'],
  ['books', 'Books'],
  ['reviews', 'Reviews'],
  ['quotes', 'Quotes'],
  ['writing', 'Writing'],
  ['connect', 'Connect']
];

export default function Nav({ active }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header className={`nav${solid ? ' nav--solid' : ''}`}>
        <div className="nav__inner wrap">
          <a className="nav__brand" href="#home" aria-label="Apex — home">
            <ApexMark />
          </a>

          <nav className="nav__desktop" aria-label="Primary">
            <ul className="nav__links">
              {LINKS.map(([id, label]) => (
                <li key={id}>
                  <a
                    className={`nav__link${active === id ? ' is-active' : ''}`}
                    href={`#${id}`}
                    aria-current={active === id ? 'page' : undefined}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className={`nav__burger${open ? ' is-open' : ''}`}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <div className="menu__inner">
          <p className="menu__eyebrow">Navigate the philosophy</p>
          <ul className="menu__links">
            {LINKS.map(([id, label], index) => (
              <li key={id} style={{ transitionDelay: `${90 + index * 45}ms` }}>
                <a href={`#${id}`} onClick={() => setOpen(false)}>
                  <span className="menu__num">{String(index + 1).padStart(2, '0')}</span>
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="menu__tag">Think · Create · Transcend</p>
        </div>
      </div>
    </>
  );
}
