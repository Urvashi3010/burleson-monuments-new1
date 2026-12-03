import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import BrandMark from './BrandMark.jsx';
import { site } from '../data/site.js';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  /* Condense the bar once the page starts moving. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* A route change always closes the menu. */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* Lock the page, and let Escape close the menu. */
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';

    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('menu-open');
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="shell header-inner">
          <Link to="/" className="brand" aria-label="Burleson Monuments — home">
            <BrandMark />
            <span className="brand-text">
              <span className="brand-name">Burleson</span>
              <span className="brand-sub">Monument Design &amp; Mfg.</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Primary">
            {site.nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => (isActive ? 'active' : undefined)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <a className="header-phone" href={`tel:+1${site.phoneTollFree.replace(/-/g, '')}`}>
              <span className="header-phone-label">Toll free</span>
              <span className="header-phone-number">800&#8202;·&#8202;863&#8202;·&#8202;2662</span>
            </a>
            <Link className="btn btn--brass btn--sm" to="/visit">
              Begin a Memorial
            </Link>
            <button
              type="button"
              className="nav-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu${open ? ' is-open' : ''}`}
        aria-hidden={!open}
      >
        <nav className="mobile-nav" aria-label="Mobile">
          {site.nav.map((item, i) => (
            <Link key={item.to} to={item.to} tabIndex={open ? 0 : -1}>
              <em>0{i + 1}</em>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <a href={`tel:+1${site.phoneTollFree.replace(/-/g, '')}`}>
            800&#8202;·&#8202;863&#8202;·&#8202;2662
          </a>
          <p>
            {site.address.street} {site.address.city}, {site.address.state}{' '}
            {site.address.zip}
          </p>
        </div>
      </div>
    </>
  );
}
