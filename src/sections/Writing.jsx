import { useState } from 'react';
import Reveal from '../components/Reveal';

const ESSAYS = [
  {
    num: '01',
    category: 'Discipline',
    read: '6 min read',
    title: 'The Quiet Violence of Comfort',
    excerpt:
      'Comfort never announces itself as a threat. It arrives as a reasonable excuse, a deserved rest, a softer version of the truth.',
    body: [
      'Comfort never announces itself as a threat. It arrives as a reasonable excuse, a deserved rest, a softer version of the truth. It does not take anything from you in a single moment; it simply keeps you exactly where you are, year after year, while your capacity quietly narrows.',
      'The danger is not rest — rest is necessary. The danger is a life organised around the avoidance of difficulty. When every uncomfortable thing is postponed, the muscles of attention, patience and courage atrophy. You do not notice until you need them.',
      'The way out is unglamorous. Choose one hard thing and keep it small enough to be undefeatable. Do it when nobody is watching and no one will congratulate you. That is the entire method. There is no secret beyond the refusal to negotiate with yourself.'
    ]
  },
  {
    num: '02',
    category: 'Potential',
    read: '5 min read',
    title: 'Potential Is a Debt You Owe Yourself',
    excerpt:
      'Potential is not a compliment. It is an obligation — and the interest on it compounds in the form of quiet resentment.',
    body: [
      'People speak about potential as though it were an achievement. It is not. Potential is a description of something that has not happened yet — a debt written in your own handwriting.',
      'The interest on that debt is paid in a specific currency: the low, constant friction of knowing you are capable of more. You feel it in the last hour of the evening, in the way you avoid certain questions, in the mild disappointment that follows an ordinary day.',
      'Settle small parts of it daily. Not the whole sum — nobody can. But a page, a rep, a difficult conversation, a sentence that needed writing. Debt paid in increments stops being a weight and becomes a record.'
    ]
  },
  {
    num: '03',
    category: 'Self-Mastery',
    read: '4 min read',
    title: 'Discipline Is Not Punishment',
    excerpt:
      'Discipline is often imagined as restriction. In practice it is the only thing that makes freedom reliable.',
    body: [
      'Discipline is usually imagined as restriction — the enemy of spontaneity, of joy, of a life that feels alive. That framing is convenient, because it lets us avoid the harder truth: without structure, freedom becomes drift.',
      'A person with no standards does not become free. They become available — to every impulse, every notification, every opinion louder than their own. Discipline is what keeps the interior quiet enough to hear yourself.',
      'The practice is simple and endless: decide in advance, then keep the decision when it becomes inconvenient. Not because suffering is noble, but because a self you can rely on is the foundation of everything else you want to build.'
    ]
  },
  {
    num: '04',
    category: 'Becoming',
    read: '7 min read',
    title: 'Become Someone You Can Trust',
    excerpt:
      'The deepest form of ambition is not achievement. It is becoming a person whose word means something — including to yourself.',
    body: [
      'Most ambition is aimed outward: a title, a number, a room you want to be in. Those things can be useful. But they are not the same as becoming someone whose word means something.',
      'Trust in yourself is built the way trust in anyone is built — through evidence. Every kept promise is a data point. Every abandoned one is a withdrawal. Over years, these accumulate into either quiet confidence or quiet self-doubt that no external success can repair.',
      'So make fewer promises and keep all of them. Speak plainly. Finish what you start, or end it honestly. The person who can be relied upon in private will not need to perform strength in public. That is the apex — not perfection, but integrity that holds under pressure.'
    ]
  }
];

export default function Writing() {
  const [open, setOpen] = useState('01');

  return (
    <section id="writing" className="section writing">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            07 — Writing
          </p>
          <h2 className="display">ESSAYS &amp; NOTES</h2>
          <p className="subtitle subtitle--left">
            Longer thoughts on discipline, ego, potential and the slow work of becoming.
          </p>
        </Reveal>

        <div className="essays">
          {ESSAYS.map((essay, index) => {
            const isOpen = open === essay.num;
            return (
              <Reveal className={`essay${isOpen ? ' is-open' : ''}`} key={essay.num} delay={index * 60}>
                <button
                  type="button"
                  className="essay__trigger"
                  onClick={() => setOpen(isOpen ? '' : essay.num)}
                  aria-expanded={isOpen}
                  aria-controls={`essay-${essay.num}`}
                >
                  <span className="essay__num">{essay.num}</span>
                  <span className="essay__main">
                    <span className="essay__meta">
                      {essay.category} · {essay.read}
                    </span>
                    <span className="essay__title">{essay.title}</span>
                    <span className="essay__excerpt">{essay.excerpt}</span>
                  </span>
                  <span className="essay__icon" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </button>

                <div className="essay__panel" id={`essay-${essay.num}`} role="region">
                  <div className="essay__panel-inner">
                    {essay.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                    ))}
                    <p className="essay__sign">— Utkarsh Kashyap</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
