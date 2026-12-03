import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Frame from '../components/Frame.jsx';
import CTABand from '../components/CTABand.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { memorials } from '../data/memorials.js';
import { alsoAvailable } from '../data/site.js';

export default function Memorials() {
  useDocumentTitle(
    'Memorials',
    'Single and companion granite markers, bronze markers and plaques, upright monuments, premium monuments, child and cremation memorials, benches and laser etching.'
  );

  return (
    <>
      <PageHero
        short
        eyebrow="What we create"
        title={
          <>
            A stone for every <em>story</em>.
          </>
        }
        lede="Nine kinds of memorial, and almost no limit on how they are drawn. Choose a stock design, or bring us a photograph and an idea."
        crumbs={[{ label: 'Memorials' }]}
      />

      <section className="section">
        <div className="shell">
          <div className="cards">
            {memorials.map((memorial, i) => (
              <Reveal
                as={Link}
                to={`/memorials/${memorial.slug}`}
                className="card"
                delay={i % 3}
                key={memorial.slug}
              >
                <Frame
                  className="card-frame"
                  src={memorial.image}
                  alt={memorial.alt}
                />
                <div className="card-body">
                  <h3>{memorial.name}</h3>
                  <p>{memorial.tagline}</p>
                  <span className="card-more">View</span>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="also">
            Also available &nbsp;·&nbsp; {alsoAvailable.join(' · ')}
          </p>
        </div>
      </section>

      <CTABand
        title="Not sure which one is right?"
        copy="That is what the first conversation is for. Bring what you know — and leave the drawing to us."
      />
    </>
  );
}
