import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

export default function NotFound() {
  useDocumentTitle('Page not found');

  return (
    <>
      <PageHero
        short
        eyebrow="404"
        title={
          <>
            This page has been <em>laid to rest</em>.
          </>
        }
        lede="The address you followed no longer exists. Nothing is lost — the memorials, the story and the workshop are all still here."
        crumbs={[{ label: 'Not found' }]}
      />

      <section className="section">
        <div className="shell two-col">
          <Reveal>
            <h2 className="subhead">Where you might be going</h2>
            <p className="body-text">
              The memorials are the heart of the site, and the gallery shows what
              they look like once placed. If you were looking for directions or
              opening hours, they are on the visit page.
            </p>
            <div className="cta-actions mt-l">
              <Link className="btn btn--brass" to="/memorials">
                See the memorials
              </Link>
              <Link className="btn btn--ink" to="/visit">
                Visit us
              </Link>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <ul className="includes">
              <li>
                <Link to="/story">Our story, since 1970</Link>
              </li>
              <li>
                <Link to="/process">How ordering works</Link>
              </li>
              <li>
                <Link to="/gallery">Recently placed memorials</Link>
              </li>
              <li>
                <Link to="/pledge">What families can count on</Link>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
