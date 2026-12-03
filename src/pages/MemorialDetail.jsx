import { Link, useParams } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Frame from '../components/Frame.jsx';
import CTABand from '../components/CTABand.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { getMemorial, memorials } from '../data/memorials.js';
import { site } from '../data/site.js';
import NotFound from './NotFound.jsx';

export default function MemorialDetail() {
  const { slug } = useParams();
  const memorial = getMemorial(slug);

  useDocumentTitle(
    memorial ? memorial.name : 'Memorial not found',
    memorial ? memorial.summary : undefined
  );

  if (!memorial) return <NotFound />;

  const related = memorials
    .filter((item) => item.slug !== memorial.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Memorials"
        title={memorial.name}
        lede={memorial.tagline}
        image={memorial.image}
        alt={memorial.alt}
        crumbs={[{ label: 'Memorials', to: '/memorials' }, { label: memorial.name }]}
      />

      <section className="detail">
        <div className="shell detail-grid">
          <div className="detail-main">
            <Reveal as="h2">About this memorial</Reveal>

            {memorial.paragraphs.map((paragraph, i) => (
              <Reveal as="p" delay={i} key={paragraph.slice(0, 24)}>
                {paragraph}
              </Reveal>
            ))}

            <Reveal as="h2" className="mt-l" delay={2}>
              What is included
            </Reveal>
            <ul className="includes">
              {memorial.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <Reveal as="h2" className="mt-l" delay={3}>
              Options
            </Reveal>
            <ul className="options">
              {memorial.options.map((option) => (
                <li key={option}>{option}</li>
              ))}
            </ul>
          </div>

          <Reveal as="aside" className="side-card" delay={1}>
            <h3>Begin this memorial</h3>
            <p>
              Tell us the name and the dates, and we will draw it for you at no
              charge. Nothing is cut until the drawing is right.
            </p>
            <Link className="btn btn--brass" to="/visit">
              Request a drawing
            </Link>

            <ul className="side-list">
              <li>
                <strong>Office</strong>
                <a href={`tel:+1${site.phoneOffice.replace(/-/g, '')}`}>
                  {site.phoneOffice}
                </a>
              </li>
              <li>
                <strong>Toll free</strong>
                <a href={`tel:+1${site.phoneTollFree.replace(/-/g, '')}`}>
                  {site.phoneTollFree}
                </a>
              </li>
              <li>
                <strong>Email</strong>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <strong>Visit</strong>
                {site.address.street}, {site.address.city}, {site.address.state}{' '}
                {site.address.zip}
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--paper2">
        <div className="shell">
          <header className="section-head">
            <Reveal as="p" className="eyebrow">
              <span className="eyebrow-line" />
              Also consider
            </Reveal>
            <Reveal as="h2" delay={1}>
              Other <em>memorials</em>.
            </Reveal>
          </header>

          <div className="cards">
            {related.map((item, i) => (
              <Reveal
                as={Link}
                to={`/memorials/${item.slug}`}
                className="card"
                delay={i}
                key={item.slug}
              >
                <Frame className="card-frame" src={item.image} alt={item.alt} />
                <div className="card-body">
                  <h3>{item.name}</h3>
                  <p>{item.tagline}</p>
                  <span className="card-more">View</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
