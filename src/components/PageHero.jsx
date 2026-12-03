import { Link } from 'react-router-dom';
import Frame from './Frame.jsx';
import Reveal from './Reveal.jsx';

/**
 * The header used by every page except the home hero: a dark photographic
 * band with breadcrumbs, title and one line of context.
 */
export default function PageHero({
  eyebrow,
  title,
  lede,
  image,
  alt = '',
  crumbs = [],
  short = false,
  compact = false,
}) {
  return (
    <section
      className={`page-hero${short ? ' page-hero--short' : ''}${compact ? ' page-hero--compact' : ''}`}
    >
      {image && (
        <Frame src={image} alt={alt} className="page-hero-media" quiet eager />
      )}
      <div className="page-hero-veil" aria-hidden="true" />

      <div className="shell page-hero-inner">
        {crumbs.length > 0 && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {crumbs.map((crumb) => (
              <span key={crumb.label}>
                <span aria-hidden="true"> / </span>
                {crumb.to ? (
                  <Link to={crumb.to}>{crumb.label}</Link>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && (
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow-line" />
            {eyebrow}
          </p>
        )}

        <Reveal as="h1">{title}</Reveal>
        {lede && (
          <Reveal as="p" className="page-hero-lede" delay={1}>
            {lede}
          </Reveal>
        )}
      </div>
    </section>
  );
}
