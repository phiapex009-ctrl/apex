import Reveal from '../components/Reveal';

const PILLARS = [
  {
    num: 'I',
    title: 'AWAKEN MINDS',
    text: 'Challenge comfortable thinking. Ask the questions that make a person pause, reconsider, and choose a larger life.'
  },
  {
    num: 'II',
    title: 'BUILD CHARACTER',
    text: 'Turn insight into integrity. Ideas are worthless until they reshape how a person acts when nobody is watching.'
  },
  {
    num: 'III',
    title: 'CREATE IMPACT',
    text: 'Move people from intention to contribution — from private ambition to work that leaves the world changed.'
  },
  {
    num: 'IV',
    title: 'LEAVE A LEGACY',
    text: 'Build something that outlives the moment: a standard, a body of work, a way of thinking worth inheriting.'
  }
];

export default function Vision() {
  return (
    <section id="vision" className="section vision">
      <div className="vision__horizon" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="section-head section-head--center">
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow__line" aria-hidden="true" />
            03 — Vision
            <span className="eyebrow__line" aria-hidden="true" />
          </p>
          <h2 className="display">THE VISION</h2>
          <p className="subtitle">A Higher Purpose. A Greater Impact.</p>
        </Reveal>

        <Reveal className="vision__intro" delay={60}>
          <p>
            To inspire people to think deeper, live with greater purpose, develop stronger
            character, and refuse to settle for a life defined by comfort and limitation.
          </p>
        </Reveal>

        <div className="vision__grid">
          {PILLARS.map((pillar, index) => (
            <Reveal className="vision-card" key={pillar.title} delay={index * 90}>
              <span className="vision-card__num">{pillar.num}</span>
              <h3 className="vision-card__title">{pillar.title}</h3>
              <p className="vision-card__text">{pillar.text}</p>
              <span className="vision-card__line" aria-hidden="true" />
            </Reveal>
          ))}
        </div>

        <Reveal className="vision__closing" delay={80}>
          <p className="vision__closing-text">
            A world where more people think deeper, live nobler, and grow beyond their limits.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
