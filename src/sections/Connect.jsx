import { useState } from 'react';
import Reveal from '../components/Reveal';

const TOPICS = ['Reader message', 'Collaboration', 'Speaking', 'Media & press'];

const EMPTY = { name: '', email: '', topic: 'Reader message', message: '' };

export default function Connect() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState({});
  const [note, setNote] = useState('');

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setStatus('sending');
    setErrors({});
    setNote('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok && data.ok) {
        setStatus('sent');
        setNote(data.message || 'Your message has been received.');
        setForm(EMPTY);
        return;
      }

      setStatus('error');
      setErrors(data.errors || {});
      setNote(data.error || 'Something went wrong. Please try again.');
    } catch (error) {
      setStatus('error');
      setNote('The message could not be sent. Please check your connection and try again.');
    }
  };

  return (
    <section id="connect" className="section connect">
      <div className="connect__glow" aria-hidden="true" />
      <div className="wrap">
        <div className="connect__grid">
          <div className="connect__intro">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                08 — Connect
              </p>
              <h2 className="display">BEGIN THE CONVERSATION</h2>
            </Reveal>

            <Reveal delay={80}>
              <p className="connect__lead">
                If this philosophy has given you a harder, clearer standard to live by — or if you
                want to build something with it — write. Every serious message is read.
              </p>
            </Reveal>

            <Reveal delay={140} className="connect__cards">
              <div className="connect-card">
                <h3>For readers</h3>
                <p>Thoughts on the book, a question you cannot put down, or a line that stayed.</p>
              </div>
              <div className="connect-card">
                <h3>For collaborators</h3>
                <p>Writing, publishing, design and ideas that belong to this world.</p>
              </div>
              <div className="connect-card">
                <h3>For press &amp; speaking</h3>
                <p>Interviews, conversations and appearances around discipline and potential.</p>
              </div>
            </Reveal>

            <Reveal delay={180} className="connect__direct">
              <span>Direct</span>
              <a href="mailto:hello@apex-philosophy.com">hello@apex-philosophy.com</a>
            </Reveal>
          </div>

          <Reveal className="connect__form-wrap" delay={100}>
            <form className="form" onSubmit={submit} noValidate>
              <div className="form__row">
                <label className="field">
                  <span>Name</span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Your name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <em className="field__error">{errors.name}</em>}
                </label>

                <label className="field">
                  <span>Email</span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <em className="field__error">{errors.email}</em>}
                </label>
              </div>

              <label className="field">
                <span>Topic</span>
                <select name="topic" value={form.topic} onChange={update('topic')}>
                  {TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Message</span>
                <textarea
                  name="message"
                  rows="6"
                  value={form.message}
                  onChange={update('message')}
                  placeholder="Say it plainly."
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <em className="field__error">{errors.message}</em>}
              </label>

              <button className="btn btn--gold btn--wide" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send the message'}
                {status !== 'sending' && <span aria-hidden="true">→</span>}
              </button>

              {note && (
                <p className={`form__note form__note--${status}`} role="status">
                  {note}
                </p>
              )}
              <p className="form__small">
                No lists, no noise. Your message goes directly to Utkarsh.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
