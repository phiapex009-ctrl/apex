import ApexMark from '../components/ApexMark';
import Reveal from '../components/Reveal';

const PILLARS = [
  {
    num: 'I',
    title: 'DISCIPLINE',
    text: 'Master yourself before attempting to master the world.'
  },
  {
    num: 'II',
    title: 'AMBITION',
    text: 'Your current circumstances do not define your final destination.'
  },
  {
    num: 'III',
    title: 'ACTION',
    text: 'Potential remains potential until you act.'
  },
  {
    num: 'IV',
    title: 'GROWTH',
    text: 'Become someone your future self will respect.'
  }
];

export default function Home() {
  return (
    <>
      <section id="home" className="hero">
        <div className="hero__bg" aria-hidden="true" />
        <div className="hero__veil" aria-hidden="true" />
        <div className="hero__embers" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="hero__content">
          <p className="hero__eyebrow">A philosophy of becoming</p>
          <h1 className="hero__mark">
            <ApexMark />
          </h1>
          <p className="hero__headline">
            THINK DEEPER.
            <br />
            STRIVE HIGHER.
            <br />
            BECOME MORE.
          </p>
          <p className="hero__sub">
            A philosophy of discipline, ambition, self-mastery and becoming.
          </p>
          <div className="hero__cta">
            <a className="btn btn--gold" href="#philosophy">
              Enter the Philosophy <span aria-hidden="true">→</span>
            </a>
            <a className="btn btn--ghost" href="#books">
              Explore the Books <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <a className="hero__scroll" href="#statement" aria-label="Scroll to the statement">
          <span>Scroll</span>
          <i aria-hidden="true" />
        </a>
      </section>

      <section id="statement" className="section statement">
        <div className="wrap">
          <Reveal className="statement__inner">
            <p className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              The premise
            </p>
            <p className="statement__text">
              <ApexMark className="statement__mark" /> is a journey beyond comfort — a pursuit of
              greater thought, stronger character, purposeful action, and the highest version of
              yourself.
            </p>
          </Reveal>

          <div className="pillars">
            {PILLARS.map((pillar, index) => (
              <Reveal className="pillar" key={pillar.title} delay={index * 110}>
                <span className="pillar__num">{pillar.num}</span>
                <h3 className="pillar__title">{pillar.title}</h3>
                <p className="pillar__text">{pillar.text}</p>
                <span className="pillar__glow" aria-hidden="true" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
