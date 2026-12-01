import ApexMark from './ApexMark';

const LINKS = [
  ['#home', 'Home'],
  ['#about', 'About'],
  ['#philosophy', 'Philosophy'],
  ['#vision', 'Vision'],
  ['#books', 'Books'],
  ['#reviews', 'Reviews'],
  ['#quotes', 'Quotes'],
  ['#writing', 'Writing'],
  ['#connect', 'Connect']
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <ApexMark className="footer__mark" />
            <p className="footer__name">UTKARSH KASHYAP</p>
            <p className="footer__tag">Think · Create · Transcend</p>
          </div>

          <nav className="footer__nav" aria-label="Footer">
            {LINKS.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__rule" />

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Utkarsh Kashyap · ∮ Ap⋴x. All rights reserved.</p>
          <p className="footer__motto">Become more than you were yesterday.</p>
        </div>
      </div>
    </footer>
  );
}
