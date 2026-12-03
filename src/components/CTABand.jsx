import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';
import { site } from '../data/site.js';

/** The closing invitation repeated at the foot of every page. */
export default function CTABand({
  title = 'There is no wrong place to begin.',
  copy = 'Tell us a name, a date, or nothing at all. We will listen, and we will not pressure you into anything.',
}) {
  return (
    <section className="cta-band">
      <div className="shell cta-inner">
        <Reveal className="cta-copy">
          <h2>{title}</h2>
          <p>{copy}</p>
        </Reveal>
        <Reveal className="cta-actions" delay={1}>
          <Link className="btn btn--brass" to="/visit">
            Begin a Memorial
          </Link>
          <a
            className="btn btn--ink"
            href={`tel:+1${site.phoneTollFree.replace(/-/g, '')}`}
          >
            Call 800·863·2662
          </a>
        </Reveal>
      </div>
    </section>
  );
}
