import Reveal from '../components/Reveal';

const IDENTITIES = [
  {
    num: '01',
    title: 'A SEEKER OF KNOWLEDGE',
    text: 'Questions held longer than answers. Reading, thinking, and refusing the comfort of a settled mind.'
  },
  {
    num: '02',
    title: 'A DREAMER WITH DISCIPLINE',
    text: 'Vision without structure is fantasy. Every ambition here is measured in daily, unglamorous work.'
  },
  {
    num: '03',
    title: 'A BELIEVER IN GROWTH',
    text: 'The person you are today is a starting point — never a verdict.'
  }
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="about__glow" aria-hidden="true" />
      <div className="wrap">
        <div className="about__grid">
          <Reveal className="about__visual">
            <figure className="portrait">
              <div className="portrait__frame" aria-hidden="true" />
              <img
                src="/images/portrait.svg"
                alt="Utkarsh Kashyap — portrait in low golden light"
                width="900"
                height="1200"
                loading="lazy"
              />
              <figcaption className="portrait__caption">
                <span>Utkarsh Kashyap</span>
                <span>Writer · Thinker</span>
              </figcaption>
            </figure>
            <p className="about__vertical" aria-hidden="true">
              ∮ Ap⋴x — Think · Create · Transcend
            </p>
          </Reveal>

          <div className="about__content">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                01 — About
              </p>
              <h2 className="display about__title">UTKARSH KASHYAP</h2>
            </Reveal>

            <Reveal delay={80} className="about__bio">
              <p>
                I’m Utkarsh Kashyap, a writer, thinker, and believer in the power of human
                potential. I created <strong>∮ Ap⋴x</strong> as more than a name — it is a
                philosophy built around discipline, ambition, self-mastery, and the courage to
                become more than what circumstances expect.
              </p>
              <p>
                My work explores the deeper questions of life, growth, purpose, and the person we
                are capable of becoming. I believe potential means little without action, and
                dreams mean little without the discipline to pursue them.
              </p>
              <p>
                Through my writing and ideas, I aim to challenge comfortable thinking, awaken
                ambition, and inspire people to rise beyond their perceived limits.
              </p>
            </Reveal>

            <div className="identities">
              {IDENTITIES.map((item, index) => (
                <Reveal className="identity" key={item.title} delay={index * 90}>
                  <span className="identity__num">{item.num}</span>
                  <div>
                    <h3 className="identity__title">{item.title}</h3>
                    <p className="identity__text">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="about__quote" delay={120}>
              <blockquote>
                “The journey is not about becoming perfect. It is about becoming greater than who
                you were yesterday.”
              </blockquote>
              <cite>— Utkarsh Kashyap</cite>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
