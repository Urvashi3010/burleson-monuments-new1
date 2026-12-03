import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { site } from '../data/site.js';

const emptyForm = { name: '', email: '', phone: '', message: '' };

export default function Visit() {
  useDocumentTitle(
    'Visit Us',
    '216 East Ellison St., Burleson, Texas 76028. Open Tuesday to Friday 10–5 and Saturday 10–3. Call 817-295-2662 or 800-863-2662.'
  );

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  const update = (field) => (event) => {
    setForm((previous) => ({ ...previous, [field]: event.target.value }));
    setErrors((previous) => ({ ...previous, [field]: false }));
  };

  function handleSubmit(event) {
    event.preventDefault();

    const next = {};
    if (!form.name.trim()) next.name = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = true;
    if (!form.message.trim()) next.message = true;

    setErrors(next);

    const firstInvalid = Object.keys(next)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim() || '—'}`,
      '',
      form.message.trim(),
    ].join('\n');

    window.location.href =
      `mailto:${site.email}` +
      `?subject=${encodeURIComponent(`Website enquiry — ${form.name.trim()}`)}` +
      `&body=${encodeURIComponent(body)}`;

    setStatus(
      'Opening your email program with the note ready to send. If nothing happens, write to ' +
        `${site.email} or call ${site.phoneTollFree}.`
    );
  }

  return (
    <>
      <PageHero
        compact
        eyebrow="Visit us"
        title={
          <>
            Come sit with <em>us</em>.
          </>
        }
        lede="Our office is just off I-35W, south of Fort Worth. There is no appointment to make and no pressure to decide. Bring a photograph, a verse, or nothing at all."
        crumbs={[{ label: 'Visit Us' }]}
      />

      <section className="section section--tight">
        <div className="shell visit-grid">
          <div className="visit-info">
            <Reveal as="p" className="eyebrow">
              <span className="eyebrow-line" />
              The office
            </Reveal>
            <Reveal as="h2" delay={1}>
              Find us on <em>Ellison Street</em>.
            </Reveal>
            <Reveal as="p" className="section-lede" delay={2}>
              We are a small workshop with a showroom of granite samples, finished
              markers and photographs of work we have placed. Come and handle the
              stone before you choose it.
            </Reveal>

            <div className="visit-details">
              <Reveal className="visit-detail" delay={3}>
                <span className="visit-label">Address</span>
                <p>
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.state} {site.address.zip}
                </p>
                <a
                  className="text-link"
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions
                </a>
              </Reveal>

              <Reveal className="visit-detail" delay={4}>
                <span className="visit-label">Office hours</span>
                {site.hours.map((slot) => (
                  <p key={slot.days}>
                    {slot.days} · {slot.time}
                  </p>
                ))}
              </Reveal>

              <Reveal className="visit-detail" delay={5}>
                <span className="visit-label">Speak with us</span>
                <p>
                  <a
                    className="phone-link"
                    href={`tel:+1${site.phoneOffice.replace(/-/g, '')}`}
                  >
                    {site.phoneOffice}
                  </a>
                  <br />
                  <a
                    className="phone-link"
                    href={`tel:+1${site.phoneTollFree.replace(/-/g, '')}`}
                  >
                    {site.phoneTollFree}
                  </a>{' '}
                  toll free
                  <br />
                  Fax {site.fax}
                </p>
                <a className="text-link" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </Reveal>
            </div>
          </div>

          <Reveal className="form-wrap" delay={2}>
            <h2 className="form-title">Tell us how we can help</h2>
            <p className="form-note">
              Send us a note and we will answer the same week. If it is easier,
              call{' '}
              <a href={`tel:+1${site.phoneTollFree.replace(/-/g, '')}`}>
                {site.phoneTollFree}
              </a>
              .
            </p>

            <form className="form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={update('name')}
                  className={errors.name ? 'is-invalid' : undefined}
                  aria-invalid={Boolean(errors.name)}
                />
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={update('email')}
                    className={errors.email ? 'is-invalid' : undefined}
                    aria-invalid={Boolean(errors.email)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="phone">
                    Phone <span>optional</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={update('phone')}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="message">How can we help?</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={update('message')}
                  className={errors.message ? 'is-invalid' : undefined}
                  aria-invalid={Boolean(errors.message)}
                />
              </div>

              <button className="btn btn--ink" type="submit">
                Send your note
              </button>

              <p className="form-fineprint">
                This opens your own email program. Nothing is stored on this
                website.
              </p>

              {status && (
                <p className="form-status" role="status">
                  {status}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
