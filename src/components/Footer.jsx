import { Link } from 'react-router-dom';
import BrandMark from './BrandMark.jsx';
import { site } from '../data/site.js';

const memorialLinks = [
  ['Single Granite Markers', '/memorials/single-granite-markers'],
  ['Companion Markers', '/memorials/companion-granite-markers'],
  ['Bronze Markers & Plaques', '/memorials/bronze-markers'],
  ['Upright Monuments', '/memorials/upright-monuments'],
  ['Laser Etching', '/memorials/laser-etching'],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <div className="footer-brand">
          <BrandMark />
          <p className="footer-wordmark">
            Burleson Monument
            <br />
            Design &amp; Mfg., Inc.
          </p>
          <p className="footer-tag">
            An everlasting expression
            <br />
            of devotion and love.
          </p>
        </div>

        <nav className="footer-col" aria-label="Explore">
          <h4>Explore</h4>
          <Link to="/story">Our Story</Link>
          <Link to="/memorials">Memorials</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/process">How It Works</Link>
          <Link to="/pledge">Our Pledge</Link>
        </nav>

        <nav className="footer-col" aria-label="Memorials">
          <h4>Memorials</h4>
          {memorialLinks.map(([label, to]) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="footer-col">
          <h4>Visit</h4>
          <p>
            {site.address.street}
            <br />
            {site.address.city}, {site.address.state} {site.address.zip}
          </p>
          <p>
            Tue – Fri · 10am – 5pm
            <br />
            Sat · 10am – 3pm
          </p>
          <a href={`tel:+1${site.phoneTollFree.replace(/-/g, '')}`}>
            800&#8202;·&#8202;863&#8202;·&#8202;2662
          </a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>

      <div className="shell footer-bottom">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <p className="footer-fine">
          Serving Texas and the 48 contiguous states since 1970.
        </p>
      </div>
    </footer>
  );
}
