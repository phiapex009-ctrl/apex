import { useState } from 'react';
import Reveal from '../components/Reveal';

const PRINCIPLES = [
  {
    num: '01',
    title: 'DISCIPLINE',
    line: 'The ability to do what must be done even when motivation disappears.',
    body: 'Motivation is weather. Discipline is architecture. One arrives and leaves without asking; the other is built deliberately, beam by beam, in the quiet hours nobody applauds. Discipline is not punishment — it is the structure that makes freedom possible.'
  },
  {
    num: '02',
    title: 'AMBITION',
    line: 'The refusal to let your current limits become your permanent identity.',
    body: 'Ambition is not greed dressed in better clothes. It is the insistence that the circumstances you were handed are a starting position, not a sentence. It is the quiet decision, repeated daily, that your life will not be smaller than your capacity.'
  },
  {
    num: '03',
    title: 'ACTION',
    line: 'Ideas become powerful only when they are transformed into action.',
    body: 'A thought held forever becomes a form of hiding. The world is not changed by insight; it is changed by contact — by the imperfect first attempt, the unglamorous repetition, the willingness to be seen beginning. Action is where philosophy stops being decoration.'
  },
  {
    num: '04',
    title: 'SELF-MASTERY',
    line: 'Before conquering the external world, learn to command the internal one.',
    body: 'Every external battle is first an internal one. The mind that cannot sit still cannot build. The ego that cannot be questioned cannot learn. Self-mastery is the slow governance of impulse, appetite, and fear — the private discipline that makes public strength believable.'
  },
  {
    num: '05',
    title: 'GROWTH',
    line: 'The goal is not to remain who you were. The goal is to continuously become.',
    body: 'Growth is not a season you complete. It is a direction you keep choosing. To grow is to outgrow — to let go of identities that once protected you, and to accept the discomfort of being a beginner again, deliberately, for the rest of your life.'
  }
];

export default function Philosophy() {
  const [open, setOpen] = useState('01');

  return (
    <section id="philosophy" className="section philosophy">
      <div className="philosophy__halo" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="section-head section-head--center">
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow__line" aria-hidden="true" />
            02 — The Philosophy
            <span className="eyebrow__line" aria-hidden="true" />
          </p>
          <h2 className="display">THE APEX PHILOSOPHY</h2>
          <p className="subtitle">Discipline. Action. Self-Mastery.</p>
        </Reveal>

        <Reveal className="philosophy__intro" delay={60}>
          <p>
            APEX is not simply a name. It represents the continuous pursuit of becoming more —
            mentally, physically, emotionally, intellectually, and spiritually.
          </p>
          <p className="philosophy__creed">
            True potential is not unlocked by comfort. It is unlocked through discipline. Not
            through words, but through action. Not through perfection, but through relentless
            progress.
          </p>
        </Reveal>

        <div className="tenets">
          {PRINCIPLES.map((item, index) => {
            const isOpen = open === item.num;
            return (
              <Reveal className={`tenet${isOpen ? ' is-open' : ''}`} key={item.num} delay={index * 60}>
                <h3 className="tenet__heading">
                  <button
                    type="button"
                    className="tenet__trigger"
                    onClick={() => setOpen(isOpen ? '' : item.num)}
                    aria-expanded={isOpen}
                    aria-controls={`tenet-body-${item.num}`}
                  >
                    <span className="tenet__num">{item.num}</span>
                    <span className="tenet__title">{item.title}</span>
                    <span className="tenet__icon" aria-hidden="true">
                      <i />
                      <i />
                    </span>
                  </button>
                </h3>
                <div className="tenet__panel" id={`tenet-body-${item.num}`} role="region">
                  <div className="tenet__panel-inner">
                    <p className="tenet__line">{item.line}</p>
                    <p className="tenet__body">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="apex-goal" delay={80}>
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow__line" aria-hidden="true" />
            The Apex Goal
            <span className="eyebrow__line" aria-hidden="true" />
          </p>
          <p className="apex-goal__text">
            To help people break internal limitations, develop discipline, discover their
            potential, build meaningful lives, and become someone they can trust.
          </p>
          <span className="apex-goal__rule" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
}
