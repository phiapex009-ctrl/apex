import Reveal from '../components/Reveal';

const REVIEWS = [
  {
    quote:
      'Reading this felt less like a book and more like a standard I had quietly stopped holding myself to. I finished it and rewrote the next ninety days.',
    name: 'Aarav M.',
    role: 'Reader · Founder'
  },
  {
    quote:
      'The tone never begs for your attention. It simply refuses to lower the bar. I have reread the discipline section four times.',
    name: 'S. Kulkarni',
    role: 'Reader · Student of philosophy'
  },
  {
    quote:
      'There is no motivational noise here — only precise, uncomfortable clarity. It made me question which of my ambitions were actually mine.',
    name: 'Riya T.',
    role: 'Reader · Designer'
  },
  {
    quote:
      'A rare voice that treats ambition as a discipline rather than a personality. I bought copies for the people I respect most.',
    name: 'Devansh R.',
    role: 'Reader · Engineer'
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="section reviews">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            05 — Reviews
          </p>
          <h2 className="display">WHAT READERS SAY</h2>
          <p className="subtitle subtitle--left">
            Words from people who took the philosophy seriously enough to test it.
          </p>
        </Reveal>

        <div className="review-grid">
          {REVIEWS.map((review, index) => (
            <Reveal className="review-card" key={review.name} delay={index * 90}>
              <span className="review-card__mark" aria-hidden="true">
                “
              </span>
              <span className="stars" aria-label="Five out of five">
                ★★★★★
              </span>
              <blockquote>{review.quote}</blockquote>
              <footer>
                <span className="review-card__name">{review.name}</span>
                <span className="review-card__role">{review.role}</span>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
